import { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { ConfettiParticle } from '../common/ConfettiParticle';
import { CONFETTI_CONFIG, DURATIONS } from '../../constants/animations';
import { COLORS } from '../../constants/theme';
import type { LoginResponse } from '../../hooks/useLoginMutation';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type SuccessTransitionProps = {
  visible: boolean;
  onComplete: () => void;
  userData: LoginResponse | null;
};

export function SuccessTransition({
  visible,
  onComplete,
  userData,
}: SuccessTransitionProps) {
  const overlayOpacity = useSharedValue(0);
  const circleScale = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const avatarScale = useSharedValue(0);
  const avatarRotate = useSharedValue(-180);
  const checkScale = useSharedValue(0);
  const textTranslateY = useSharedValue(40);
  const textOpacity = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  const shimmerX = useSharedValue(-200);
  const finalScale = useSharedValue(1);
  const finalOpacity = useSharedValue(1);

  useEffect(() => {
    if (visible && userData) {
      overlayOpacity.value = withTiming(1, { duration: DURATIONS.normal });

      circleScale.value = withDelay(
        100,
        withTiming(1, { duration: DURATIONS.slow, easing: Easing.out(Easing.ease) })
      );

      contentOpacity.value = withDelay(350, withTiming(1, { duration: DURATIONS.normal }));

      avatarScale.value = withDelay(
        400,
        withTiming(1, { duration: DURATIONS.slow, easing: Easing.out(Easing.back(1.2)) })
      );
      avatarRotate.value = withDelay(
        400,
        withTiming(0, { duration: DURATIONS.verySlow, easing: Easing.out(Easing.ease) })
      );

      checkScale.value = withDelay(
        700,
        withSequence(
          withTiming(1.15, { duration: 150 }),
          withTiming(1, { duration: 100 })
        )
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
    userData,
    overlayOpacity,
    circleScale,
    contentOpacity,
    avatarScale,
    avatarRotate,
    checkScale,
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

  const avatarStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: avatarScale.value },
      { rotate: `${avatarRotate.value}deg` },
    ],
  }));

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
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

  if (!visible || !userData) return null;

  const confetti = [];
  for (let i = 0; i < CONFETTI_CONFIG.particleCount; i++) {
    confetti.push(
      <ConfettiParticle
        key={i}
        delay={600 + i * 20}
        startX={(Math.random() - 0.5) * SCREEN_WIDTH}
        startY={CONFETTI_CONFIG.startY}
        color={CONFETTI_CONFIG.colors[i % CONFETTI_CONFIG.colors.length]}
        size={8 + Math.random() * 8}
      />
    );
  }

  return (
    <Animated.View style={[styles.transitionOverlay, overlayStyle]}>
      <Animated.View style={[styles.expandingCircle, circleStyle]} />

      <View style={styles.confettiContainer}>{confetti}</View>

      <Animated.View style={[styles.transitionContent, contentStyle]}>
        <Animated.View style={[styles.avatarContainer, avatarStyle]}>
          <View style={styles.avatarGlow} />
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: userData.image }}
              style={styles.avatar}
              contentFit="cover"
            />
          </View>
          <Animated.View style={[styles.successBadge, checkStyle]}>
            <Ionicons name="checkmark" size={24} color={COLORS.text.inverse} />
          </Animated.View>
        </Animated.View>

        <Animated.View style={textStyle}>
          <Text style={styles.welcomeTitle}>Welcome back!</Text>
        </Animated.View>

        <Animated.Text style={[styles.userName, subtitleStyle]}>
          {userData.firstName} {userData.lastName}
        </Animated.Text>

        <Animated.View style={[styles.enterButton, subtitleStyle]}>
          <Text style={styles.enterButtonText}>Entering app...</Text>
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
    backgroundColor: '#eff6ff',
  },
  confettiContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
  transitionContent: {
    alignItems: 'center',
    zIndex: 10,
  },
  avatarContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  avatarWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: COLORS.background.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  successBadge: {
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
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  userName: {
    fontSize: 20,
    fontWeight: '500',
    color: COLORS.primary,
    marginBottom: 40,
  },
  enterButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  enterButtonText: {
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
