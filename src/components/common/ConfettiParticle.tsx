import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { CONFETTI_CONFIG } from '../../constants/animations';

type ConfettiParticleProps = {
  delay: number;
  startX: number;
  startY: number;
  color: string;
  size: number;
};

export function ConfettiParticle({
  delay,
  startX,
  startY,
  color,
  size,
}: ConfettiParticleProps) {
  const progress = useSharedValue(0);
  const opacity = useSharedValue(0);
  const endX = startX + (Math.random() - 0.5) * 300;
  const endY = startY + Math.random() * 400 + 200;
  const rotation = Math.random() * 720 - 360;

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withSequence(
        withTiming(1, { duration: 100 }),
        withDelay(800, withTiming(0, { duration: 300 }))
      )
    );
    progress.value = withDelay(
      delay,
      withTiming(1, {
        duration: CONFETTI_CONFIG.duration,
        easing: Easing.out(Easing.quad),
      })
    );
  }, [delay, opacity, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: interpolate(progress.value, [0, 1], [startX, endX]) },
      { translateY: interpolate(progress.value, [0, 1], [startY, endY]) },
      { rotate: `${interpolate(progress.value, [0, 1], [0, rotation])}deg` },
      { scale: interpolate(progress.value, [0, 0.2, 1], [0, 1, 0.3]) },
    ],
  }));

  return (
    <Animated.View
      style={[
        styles.confetti,
        {
          width: size,
          height: size * 0.6,
          backgroundColor: color,
          borderRadius: 2,
        },
        animatedStyle,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  confetti: {
    position: 'absolute',
  },
});
