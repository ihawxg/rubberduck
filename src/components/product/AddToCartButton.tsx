import { useState, useEffect } from 'react';
import { Text, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  interpolateColor,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { mediumHaptic, successHaptic } from '../../utils/haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type AddToCartButtonState = 'idle' | 'loading' | 'success' | 'disabled';

type AddToCartButtonProps = {
  onPress: () => Promise<void> | void;
  disabled?: boolean;
  disabledText?: string;
  price?: number;
  fullWidth?: boolean;
};

const BUTTON_HEIGHT = 54;
const EXPANDED_WIDTH = 180;
const COLLAPSED_WIDTH = 54;

export function AddToCartButton({
  onPress,
  disabled = false,
  disabledText = 'Out of Stock',
  price,
  fullWidth = false,
}: AddToCartButtonProps) {
  const [buttonState, setButtonState] = useState<AddToCartButtonState>(
    disabled ? 'disabled' : 'idle'
  );

  const buttonWidth = useSharedValue(fullWidth ? 1 : EXPANDED_WIDTH);
  const colorProgress = useSharedValue(0);
  const checkmarkScale = useSharedValue(0);
  const contentOpacity = useSharedValue(1);
  const loadingOpacity = useSharedValue(0);
  const checkmarkOpacity = useSharedValue(0);
  const pressScale = useSharedValue(1);

  useEffect(() => {
    setButtonState(disabled ? 'disabled' : 'idle');
  }, [disabled]);

  const resetToIdle = () => {
    setButtonState('idle');
    buttonWidth.value = withTiming(fullWidth ? 1 : EXPANDED_WIDTH, { duration: 300 });
    colorProgress.value = withTiming(0, { duration: 300 });
    checkmarkScale.value = 0;
    contentOpacity.value = withTiming(1, { duration: 200 });
    loadingOpacity.value = 0;
    checkmarkOpacity.value = 0;
  };

  const handlePress = async () => {
    if (buttonState !== 'idle') return;

    mediumHaptic();

    pressScale.value = withSequence(
      withTiming(0.96, { duration: 80, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 150, easing: Easing.out(Easing.cubic) })
    );

    setButtonState('loading');
    contentOpacity.value = withTiming(0, { duration: 150 });

    if (!fullWidth) {
      buttonWidth.value = withTiming(COLLAPSED_WIDTH, { duration: 300 });
    }

    loadingOpacity.value = withDelay(150, withTiming(1, { duration: 150 }));

    try {
      await onPress();

      setButtonState('success');
      loadingOpacity.value = withTiming(0, { duration: 150 });
      colorProgress.value = withTiming(1, { duration: 300 });
      checkmarkOpacity.value = withDelay(100, withTiming(1, { duration: 150 }));
      checkmarkScale.value = withDelay(100, withSequence(
        withTiming(1.1, { duration: 150, easing: Easing.out(Easing.cubic) }),
        withTiming(1, { duration: 100, easing: Easing.out(Easing.cubic) })
      ));

      setTimeout(() => successHaptic(), 150);

      setTimeout(() => runOnJS(resetToIdle)(), 2000);
    } catch (error) {
      resetToIdle();
    }
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      colorProgress.value,
      [0, 1],
      ['#3b82f6', '#22c55e']
    );

    return {
      backgroundColor: buttonState === 'disabled' ? '#9ca3af' : backgroundColor,
      width: fullWidth ? '100%' : buttonWidth.value,
      transform: [{ scale: pressScale.value }],
    };
  });

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const loadingAnimatedStyle = useAnimatedStyle(() => ({
    opacity: loadingOpacity.value,
  }));

  const checkmarkAnimatedStyle = useAnimatedStyle(() => ({
    opacity: checkmarkOpacity.value,
    transform: [{ scale: checkmarkScale.value }],
  }));

  const renderContent = () => {
    if (buttonState === 'disabled') {
      return (
        <Animated.View style={[styles.content, contentAnimatedStyle]}>
          <Ionicons name="ban-outline" size={20} color="#fff" />
          <Text style={styles.text}>{disabledText}</Text>
        </Animated.View>
      );
    }

    return (
      <>
        <Animated.View style={[styles.content, styles.absoluteCenter, contentAnimatedStyle]}>
          <Ionicons name="cart-outline" size={22} color="#fff" />
          <Text style={styles.text}>
            {price ? `Add · $${price.toFixed(2)}` : 'Add to Cart'}
          </Text>
        </Animated.View>

        <Animated.View style={[styles.absoluteCenter, loadingAnimatedStyle]}>
          <ActivityIndicator size="small" color="#fff" />
        </Animated.View>

        <Animated.View style={[styles.absoluteCenter, checkmarkAnimatedStyle]}>
          <Ionicons name="checkmark" size={28} color="#fff" />
        </Animated.View>
      </>
    );
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      disabled={buttonState !== 'idle'}
      style={[styles.button, buttonAnimatedStyle]}
    >
      {renderContent()}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: BUTTON_HEIGHT,
    borderRadius: BUTTON_HEIGHT / 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  absoluteCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.3,
  },
});
