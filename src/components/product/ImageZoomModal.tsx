import { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Pressable, FlatList, StatusBar } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { lightHaptic, mediumHaptic } from '../../utils/haptics';
import { ZoomableImage } from './ZoomableImage';
import { DURATIONS } from '../../constants/animations';
import type { ImagePosition } from './ImageGalleryCard';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type ImageZoomModalProps = {
  visible: boolean;
  images: string[];
  initialIndex: number;
  sourcePosition: ImagePosition | null;
  sourceImageUri: string;
  onIndexChange?: (index: number) => void;
  onClose: () => void;
};

export function ImageZoomModal({
  visible,
  images,
  initialIndex,
  sourcePosition,
  sourceImageUri,
  onIndexChange,
  onClose,
}: ImageZoomModalProps) {
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showGallery, setShowGallery] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const progress = useSharedValue(0);
  const backdropOpacity = useSharedValue(0);

  const dismissProgress = useSharedValue(0);
  const dismissTranslateY = useSharedValue(0);

  const targetWidth = SCREEN_WIDTH;
  const targetHeight = SCREEN_WIDTH;
  const targetX = 0;
  const targetY = (SCREEN_HEIGHT - targetHeight) / 2;

  const sourceX = sourcePosition?.x ?? 0;
  const sourceY = sourcePosition?.y ?? 0;
  const sourceWidth = sourcePosition?.width ?? SCREEN_WIDTH;
  const sourceHeight = sourcePosition?.height ?? SCREEN_WIDTH;

  useEffect(() => {
    if (visible && sourcePosition) {
      setCurrentIndex(initialIndex);
      setShowGallery(false);
      setIsClosing(false);

      dismissProgress.value = 0;
      dismissTranslateY.value = 0;

      progress.value = 0;
      backdropOpacity.value = 0;

      progress.value = withTiming(1, {
        duration: DURATIONS.slow,
        easing: Easing.out(Easing.cubic),
      }, (finished) => {
        if (finished) {
          runOnJS(setShowGallery)(true);
        }
      });

      backdropOpacity.value = withTiming(1, {
        duration: DURATIONS.slow,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [visible, sourcePosition, initialIndex]);

  const handleClose = () => {
    if (isClosing) return;

    setIsClosing(true);
    setShowGallery(false);
    mediumHaptic();

    if (currentIndex === initialIndex) {
      progress.value = withTiming(0, {
        duration: DURATIONS.normal,
        easing: Easing.inOut(Easing.cubic),
      }, (finished) => {
        if (finished) {
          runOnJS(onClose)();
        }
      });

      backdropOpacity.value = withTiming(0, {
        duration: DURATIONS.normal,
        easing: Easing.out(Easing.cubic),
      });
    } else {
      backdropOpacity.value = withTiming(0, {
        duration: DURATIONS.fast,
        easing: Easing.out(Easing.cubic),
      }, (finished) => {
        if (finished) {
          runOnJS(onClose)();
        }
      });
    }
  };

  const expandingImageStyle = useAnimatedStyle(() => {
    const width = interpolate(progress.value, [0, 1], [sourceWidth, targetWidth]);
    const height = interpolate(progress.value, [0, 1], [sourceHeight, targetHeight]);
    const x = interpolate(progress.value, [0, 1], [sourceX, targetX]);
    const y = interpolate(progress.value, [0, 1], [sourceY, targetY]);
    const borderRadius = interpolate(progress.value, [0, 1], [12, 0]);

    return {
      position: 'absolute',
      left: x,
      top: y,
      width,
      height,
      borderRadius,
      overflow: 'hidden',
    };
  });

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value * (1 - dismissProgress.value * 0.5),
  }));

  const controlsStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0.5, 1], [0, 1]) * (1 - dismissProgress.value),
  }));

  if (!visible) return null;

  return (
    <View style={[StyleSheet.absoluteFill, styles.modalContainer]} pointerEvents="box-none">
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <GestureHandlerRootView style={styles.container}>
        <Animated.View style={[styles.backdrop, backdropStyle]} />

        {!showGallery && (!isClosing || currentIndex === initialIndex) && (
          <Animated.View style={expandingImageStyle}>
            <Image
              source={{ uri: sourceImageUri || images[initialIndex] }}
              style={styles.expandingImage}
              contentFit="cover"
            />
          </Animated.View>
        )}

        {showGallery && (
          <View style={styles.galleryContainer}>
            <FlatList
              data={images}
              keyExtractor={(_, index) => index.toString()}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              initialScrollIndex={initialIndex}
              getItemLayout={(_, index) => ({
                length: SCREEN_WIDTH,
                offset: SCREEN_WIDTH * index,
                index,
              })}
              onMomentumScrollEnd={(e) => {
                const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
                if (index !== currentIndex) {
                  setCurrentIndex(index);
                  onIndexChange?.(index);
                  lightHaptic();
                }
              }}
              renderItem={({ item, index }) => (
                <View style={styles.imageContainer}>
                  <ZoomableImage
                    uri={item}
                    isActive={index === currentIndex}
                    onDismiss={handleClose}
                    dismissProgress={dismissProgress}
                    dismissTranslateY={dismissTranslateY}
                  />
                </View>
              )}
            />
          </View>
        )}

        <Animated.View
          style={[styles.closeButton, { top: insets.top + 10 }, controlsStyle]}
        >
          <Pressable onPress={handleClose} style={styles.closeButtonInner}>
            <Ionicons name="close" size={28} color="#fff" />
          </Pressable>
        </Animated.View>

        {images.length > 1 && (
          <Animated.View
            style={[styles.counter, { top: insets.top + 16 }, controlsStyle]}
          >
            <Animated.Text style={styles.counterText}>
              {currentIndex + 1} / {images.length}
            </Animated.Text>
          </Animated.View>
        )}

        {images.length > 1 && showGallery && (
          <Animated.View
            style={[styles.pagination, { bottom: insets.bottom + 30 }, controlsStyle]}
          >
            {images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentIndex && styles.dotActive,
                ]}
              />
            ))}
          </Animated.View>
        )}
      </GestureHandlerRootView>
    </View>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    zIndex: 9999,
    elevation: 9999,
  },
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  closeButton: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
  },
  closeButtonInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counter: {
    position: 'absolute',
    right: 16,
    zIndex: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  counterText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  galleryContainer: {
    flex: 1,
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  expandingImage: {
    width: '100%',
    height: '100%',
  },
  pagination: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#fff',
  },
});
