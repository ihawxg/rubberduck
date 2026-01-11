import { useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  interpolate,
  Easing,
  clamp,
  SharedValue,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { lightHaptic } from '../../utils/haptics';
import { DURATIONS, THRESHOLDS } from '../../constants/animations';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type ZoomableImageProps = {
  uri: string;
  isActive: boolean;
  onDismiss: () => void;
  dismissProgress: SharedValue<number>;
  dismissTranslateY: SharedValue<number>;
};

export function ZoomableImage({
  uri,
  isActive,
  onDismiss,
  dismissProgress,
  dismissTranslateY,
}: ZoomableImageProps) {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  useEffect(() => {
    if (!isActive) {
      scale.value = 1;
      savedScale.value = 1;
      translateX.value = 0;
      translateY.value = 0;
      savedTranslateX.value = 0;
      savedTranslateY.value = 0;
    }
  }, [isActive, savedScale, savedTranslateX, savedTranslateY, scale, translateX, translateY]);

  const resetZoom = () => {
    'worklet';
    scale.value = withTiming(1, { duration: DURATIONS.fast, easing: Easing.out(Easing.cubic) });
    translateX.value = withTiming(0, {
      duration: DURATIONS.fast,
      easing: Easing.out(Easing.cubic),
    });
    translateY.value = withTiming(0, {
      duration: DURATIONS.fast,
      easing: Easing.out(Easing.cubic),
    });
    savedScale.value = 1;
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
  };

  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = Math.min(Math.max(savedScale.value * e.scale, 0.5), 4);
    })
    .onEnd(() => {
      if (scale.value < THRESHOLDS.minZoomScale) {
        resetZoom();
      } else {
        savedScale.value = scale.value;
      }
    });

  const zoomPanGesture = Gesture.Pan()
    .manualActivation(true)
    .onTouchesMove((e, stateManager) => {
      if (scale.value > 1) {
        stateManager.activate();
      } else {
        stateManager.fail();
      }
    })
    .onUpdate((e) => {
      const maxTranslateX = ((scale.value - 1) * SCREEN_WIDTH) / 2;
      const maxTranslateY = ((scale.value - 1) * SCREEN_HEIGHT) / 2;

      translateX.value = Math.min(
        Math.max(savedTranslateX.value + e.translationX, -maxTranslateX),
        maxTranslateX
      );
      translateY.value = Math.min(
        Math.max(savedTranslateY.value + e.translationY, -maxTranslateY),
        maxTranslateY
      );
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    });

  const dismissPanGesture = Gesture.Pan()
    .activeOffsetY([-10, 10])
    .failOffsetX([-20, 20])
    .onUpdate((e) => {
      if (scale.value <= 1) {
        dismissTranslateY.value = e.translationY;
        dismissProgress.value = clamp(
          Math.abs(e.translationY) / THRESHOLDS.dismissGesture,
          0,
          1
        );
      }
    })
    .onEnd((e) => {
      if (scale.value <= 1) {
        if (
          Math.abs(e.translationY) > THRESHOLDS.dismissGesture ||
          Math.abs(e.velocityY) > 800
        ) {
          runOnJS(onDismiss)();
        } else {
          dismissTranslateY.value = withTiming(0, {
            duration: DURATIONS.fast,
            easing: Easing.out(Easing.cubic),
          });
          dismissProgress.value = withTiming(0, {
            duration: DURATIONS.fast,
            easing: Easing.out(Easing.cubic),
          });
        }
      }
    });

  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      runOnJS(lightHaptic)();
      if (scale.value > 1) {
        resetZoom();
      } else {
        scale.value = withTiming(THRESHOLDS.maxZoomScale, {
          duration: DURATIONS.normal,
          easing: Easing.out(Easing.cubic),
        });
        savedScale.value = THRESHOLDS.maxZoomScale;
      }
    });

  const composedGesture = Gesture.Simultaneous(
    pinchGesture,
    zoomPanGesture,
    Gesture.Race(dismissPanGesture, doubleTapGesture)
  );

  const animatedStyle = useAnimatedStyle(() => {
    const dismissScale = interpolate(dismissProgress.value, [0, 1], [1, 0.85]);
    return {
      transform: [
        { scale: scale.value * dismissScale },
        { translateX: translateX.value },
        { translateY: translateY.value + dismissTranslateY.value },
      ],
    };
  });

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View style={[styles.zoomContainer, animatedStyle]}>
        <Image source={{ uri }} style={styles.zoomImage} contentFit="contain" />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  zoomContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  zoomImage: {
    width: '100%',
    height: '100%',
  },
});
