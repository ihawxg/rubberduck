import { useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSplashAnimations } from '../hooks/useSplashAnimations';
import { FloatingShape } from './auth/FloatingShape';
import { ConfettiParticle } from './common/ConfettiParticle';
import { COLORS } from '../constants/theme';
import { CONFETTI_CONFIG } from '../constants/animations';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type SplashScreenProps = {
  visible: boolean;
  onComplete: () => void;
};

const FLOATING_SHAPES = [
  { size: 80, color: 'rgba(59, 130, 246, 0.12)', x: -30, y: 100, delay: 0 },
  { size: 60, color: 'rgba(16, 185, 129, 0.10)', x: SCREEN_WIDTH - 80, y: 150, delay: 200 },
  { size: 100, color: 'rgba(139, 92, 246, 0.08)', x: SCREEN_WIDTH - 120, y: SCREEN_HEIGHT - 200, delay: 400 },
  { size: 70, color: 'rgba(249, 115, 22, 0.10)', x: 20, y: SCREEN_HEIGHT - 250, delay: 600 },
  { size: 50, color: 'rgba(236, 72, 153, 0.08)', x: SCREEN_WIDTH / 2 - 25, y: 80, delay: 300 },
  { size: 40, color: 'rgba(6, 182, 212, 0.10)', x: 60, y: SCREEN_HEIGHT / 2, delay: 500 },
];

export function SplashScreen({ visible, onComplete }: SplashScreenProps) {
  const {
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
  } = useSplashAnimations({
    onAnimationComplete: onComplete,
  });

  useEffect(() => {
    if (!visible) {
      startExitAnimation();
    }
  }, [visible, startExitAnimation]);

  const confetti = useMemo(() => {
    const particles = [];
    for (let i = 0; i < CONFETTI_CONFIG.particleCount; i++) {
      particles.push(
        <ConfettiParticle
          key={i}
          delay={1200 + i * 25}
          startX={(Math.random() - 0.5) * SCREEN_WIDTH}
          startY={CONFETTI_CONFIG.startY}
          color={CONFETTI_CONFIG.colors[i % CONFETTI_CONFIG.colors.length]}
          size={6 + Math.random() * 6}
        />
      );
    }
    return particles;
  }, [])

  return (
    <Animated.View style={[styles.container, containerAnimatedStyle]}>
      <View style={styles.backgroundGradient} />

      {FLOATING_SHAPES.map((shape, index) => (
        <FloatingShape
          key={index}
          size={shape.size}
          color={shape.color}
          initialX={shape.x}
          initialY={shape.y}
          delay={shape.delay}
        />
      ))}

      <View style={styles.confettiContainer}>{confetti}</View>

      <View style={styles.content}>
        <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
          <View style={styles.logoGlow} />
          <View style={styles.logoInner}>
            <Text style={styles.logoEmoji}>🦆</Text>
          </View>
        </Animated.View>

        <Animated.Text style={[styles.title, titleAnimatedStyle]}>
          Task Duck
        </Animated.Text>

        <Animated.Text style={[styles.tagline, taglineAnimatedStyle]}>
          Get your ducks in a row
        </Animated.Text>

        <Animated.View style={[styles.loadingContainer, loadingAnimatedStyle]}>
          <View style={styles.dotsContainer}>
            <Animated.View style={[styles.dot, dot1Style]} />
            <Animated.View style={[styles.dot, dot2Style]} />
            <Animated.View style={[styles.dot, dot3Style]} />
          </View>

          <View style={styles.progressBarContainer}>
            <Animated.View style={[styles.progressBar, progressBarStyle]}>
              <Animated.View style={[styles.shimmer, shimmerStyle]} />
            </Animated.View>
          </View>

          <Text style={styles.loadingText}>Loading</Text>
        </Animated.View>
      </View>

      <View style={styles.bottomBranding}>
        <Text style={styles.versionText}>v1.0.0</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  backgroundGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#f0f7ff',
    opacity: 0.5,
  },
  confettiContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  logoInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 3,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  logoEmoji: {
    fontSize: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.text.secondary,
    marginBottom: 60,
    letterSpacing: 0.3,
  },
  loadingContainer: {
    alignItems: 'center',
    width: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  progressBarContainer: {
    width: 200,
    height: 4,
    backgroundColor: COLORS.border.light,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 60,
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    transform: [{ skewX: '-20deg' }],
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text.muted,
    letterSpacing: 0.2,
  },
  bottomBranding: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 12,
    color: COLORS.text.muted,
    fontWeight: '500',
  },
});
