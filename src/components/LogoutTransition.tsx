import { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { ConfettiParticle } from './common/ConfettiParticle';
import { DURATIONS } from '../constants/animations';
import { COLORS } from '../constants/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const LOGOUT_CONFETTI_COLORS = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4',
  '#10b981',
];

type LogoutTransitionProps = {
  visible: boolean;
  onComplete: () => void;
};

export function LogoutTransition({ visible, onComplete }: LogoutTransitionProps) {
  const overlayOpacity = useSharedValue(0);
  const circleScale = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const iconScale = useSharedValue(0);
  const iconRotate = useSharedValue(180);
  const badgeScale = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(40);
  const subtitleOpacity = useSharedValue(0);
  const shimmerX = useSharedValue(-200);
  const finalScale = useSharedValue(1);
  const finalOpacity = useSharedValue(1);

  useEffect(() => {
    if (visible) {
      overlayOpacity.value = withTiming(1, { duration: DURATIONS.normal });

      circleScale.value = withDelay(
        100,
        withTiming(1, { duration: DURATIONS.slow, easing: Easing.out(Easing.ease) })
      );

      contentOpacity.value = withDelay(350, withTiming(1, { duration: DURATIONS.normal }));

      iconScale.value = withDelay(
        400,
        withTiming(1, { duration: DURATIONS.slow, easing: Easing.out(Easing.back(1.2)) })
      );
      iconRotate.value = withDelay(
        400,
        withTiming(0, { duration: DURATIONS.verySlow, easing: Easing.out(Easing.ease) })
      );

      badgeScale.value = withDelay(
        700,
        withSequence(withTiming(1.15, { duration: 150 }), withTiming(1, { duration: 100 }))
      );

      textOpacity.value = withDelay(800, withTiming(1, { duration: DURATIONS.normal }));
      textTranslateY.value = withDelay(
        800,
        withTiming(0, { duration: 350, easing: Easing.out(Easing.ease) })
      );

      subtitleOpacity.value = withDelay(950, withTiming(1, { duration: DURATIONS.normal }));

      shimmerX.value = withDelay(
        1100,
        withTiming(400, { duration: 800, easing: Easing.inOut(Easing.ease) })
      );

      finalScale.value = withDelay(
        2200,
        withTiming(1.08, { duration: 350, easing: Easing.in(Easing.ease) })
      );
      finalOpacity.value = withDelay(
        2200,
        withTiming(0, { duration: 350 }, () => {
          runOnJS(onComplete)();
        })
      );
    }
  }, [
    visible,
    overlayOpacity,
    circleScale,
    contentOpacity,
    iconScale,
    iconRotate,
    badgeScale,
    textOpacity,
    textTranslateY,
    subtitleOpacity,
    shimmerX,
    finalScale,
    finalOpacity,
    onComplete,
  ]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value * finalOpacity.value,
    transform: [{ scale: finalScale.value }],
  }));

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: circleScale.value }],
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }, { rotate: `${iconRotate.value}deg` }],
  }));

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerX.value }],
  }));

  if (!visible) return null;

  const confetti = [];
  for (let i = 0; i < 50; i++) {
    confetti.push(
      <ConfettiParticle
        key={i}
        delay={500 + i * 20}
        startX={(Math.random() - 0.5) * SCREEN_WIDTH}
        startY={-100}
        color={LOGOUT_CONFETTI_COLORS[i % LOGOUT_CONFETTI_COLORS.length]}
        size={8 + Math.random() * 8}
      />
    );
  }

  return (
    <Animated.View style={[styles.transitionOverlay, overlayStyle]}>
      <Animated.View style={[styles.expandingCircle, circleStyle]} />

      <View style={styles.confettiContainer}>{confetti}</View>

      <Animated.View style={[styles.transitionContent, contentStyle]}>
        <Animated.View style={[styles.iconContainer, iconStyle]}>
          <View style={styles.iconGlow} />
          <View style={styles.iconWrapper}>
            <Text style={styles.waveEmoji}>👋</Text>
          </View>
          <Animated.View style={[styles.logoutBadge, badgeStyle]}>
            <Ionicons name="checkmark" size={24} color={COLORS.text.inverse} />
          </Animated.View>
        </Animated.View>

        <Animated.View style={textStyle}>
          <Text style={styles.goodbyeTitle}>See you soon!</Text>
        </Animated.View>

        <Animated.Text style={[styles.goodbyeSubtitle, subtitleStyle]}>
          You've been logged out
        </Animated.Text>

        <Animated.View style={[styles.exitButton, subtitleStyle]}>
          <Text style={styles.exitButtonText}>Goodbye...</Text>
          <Animated.View style={[styles.shimmer, shimmerStyle]} />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  transitionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  expandingCircle: {
    position: 'absolute',
    width: SCREEN_HEIGHT * 1.5,
    height: SCREEN_HEIGHT * 1.5,
    borderRadius: SCREEN_HEIGHT * 0.75,
    backgroundColor: '#fef2f2',
  },
  confettiContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
  transitionContent: {
    alignItems: 'center',
    zIndex: 10,
  },
  iconContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: COLORS.background.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  waveEmoji: {
    fontSize: 56,
  },
  logoutBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: COLORS.background.primary,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  goodbyeTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  goodbyeSubtitle: {
    fontSize: 20,
    fontWeight: '500',
    color: COLORS.error,
    marginBottom: 40,
  },
  exitButton: {
    backgroundColor: COLORS.error,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: COLORS.error,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  exitButtonText: {
    color: COLORS.text.inverse,
    fontSize: 16,
    fontWeight: '600',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 100,
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    transform: [{ skewX: '-20deg' }],
  },
});
