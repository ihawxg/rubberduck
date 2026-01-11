import { useEffect, useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withRepeat,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { DURATIONS } from '../constants/animations';

type UseSplashAnimationsOptions = {
  onAnimationComplete?: () => void;
};

export function useSplashAnimations(options?: UseSplashAnimationsOptions) {
  const logoScale = useSharedValue(0.3);
  const logoOpacity = useSharedValue(0);
  const logoRotate = useSharedValue(-15);

  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(30);

  const taglineOpacity = useSharedValue(0);
  const taglineTranslateY = useSharedValue(20);

  const loadingOpacity = useSharedValue(0);
  const loadingDotScale1 = useSharedValue(0.6);
  const loadingDotScale2 = useSharedValue(0.6);
  const loadingDotScale3 = useSharedValue(0.6);

  const shimmerX = useSharedValue(-200);

  const containerScale = useSharedValue(1);
  const containerOpacity = useSharedValue(1);

  const progressWidth = useSharedValue(0);

  const startEntranceAnimations = useCallback(() => {
    logoOpacity.value = withTiming(1, { duration: DURATIONS.slow });
    logoScale.value = withSequence(
      withTiming(1.1, { duration: 400, easing: Easing.out(Easing.back(1.5)) }),
      withTiming(1, { duration: 200, easing: Easing.out(Easing.ease) })
    );
    logoRotate.value = withTiming(0, {
      duration: 600,
      easing: Easing.out(Easing.ease),
    });

    titleOpacity.value = withDelay(
      300,
      withTiming(1, { duration: DURATIONS.normal })
    );
    titleTranslateY.value = withDelay(
      300,
      withTiming(0, { duration: 400, easing: Easing.out(Easing.ease) })
    );

    taglineOpacity.value = withDelay(
      500,
      withTiming(1, { duration: DURATIONS.normal })
    );
    taglineTranslateY.value = withDelay(
      500,
      withTiming(0, { duration: 350, easing: Easing.out(Easing.ease) })
    );

    loadingOpacity.value = withDelay(
      700,
      withTiming(1, { duration: DURATIONS.normal })
    );

    loadingDotScale1.value = withDelay(
      800,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.6, { duration: 400 })
        ),
        -1,
        true
      )
    );
    loadingDotScale2.value = withDelay(
      900,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.6, { duration: 400 })
        ),
        -1,
        true
      )
    );
    loadingDotScale3.value = withDelay(
      1000,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.6, { duration: 400 })
        ),
        -1,
        true
      )
    );

    progressWidth.value = withDelay(
      800,
      withTiming(100, { duration: 1500, easing: Easing.inOut(Easing.ease) })
    );

    shimmerX.value = withDelay(
      1000,
      withRepeat(
        withTiming(400, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        -1,
        false
      )
    );
  }, [
    logoOpacity,
    logoScale,
    logoRotate,
    titleOpacity,
    titleTranslateY,
    taglineOpacity,
    taglineTranslateY,
    loadingOpacity,
    loadingDotScale1,
    loadingDotScale2,
    loadingDotScale3,
    progressWidth,
    shimmerX,
  ]);

  const startExitAnimation = useCallback(() => {
    const onComplete = options?.onAnimationComplete;

    containerScale.value = withTiming(1.05, {
      duration: 350,
      easing: Easing.in(Easing.ease),
    });
    containerOpacity.value = withTiming(
      0,
      { duration: 350 },
      finished => {
        if (finished && onComplete) {
          runOnJS(onComplete)();
        }
      }
    );
  }, [containerScale, containerOpacity, options?.onAnimationComplete]);

  useEffect(() => {
    startEntranceAnimations();
  }, [startEntranceAnimations]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotate.value}deg` },
    ],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const taglineAnimatedStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineTranslateY.value }],
  }));

  const loadingAnimatedStyle = useAnimatedStyle(() => ({
    opacity: loadingOpacity.value,
  }));

  const dot1Style = useAnimatedStyle(() => ({
    transform: [{ scale: loadingDotScale1.value }],
  }));

  const dot2Style = useAnimatedStyle(() => ({
    transform: [{ scale: loadingDotScale2.value }],
  }));

  const dot3Style = useAnimatedStyle(() => ({
    transform: [{ scale: loadingDotScale3.value }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerX.value }],
  }));

  const progressBarStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%`,
  }));

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ scale: containerScale.value }],
  }));

  return {
    logoAnimatedStyle,
    titleAnimatedStyle,
    taglineAnimatedStyle,
    loadingAnimatedStyle,
    dot1Style,
    dot2Style,
    dot3Style,
    shimmerStyle,
    progressBarStyle,
    containerAnimatedStyle,
    startExitAnimation,
  };
}
