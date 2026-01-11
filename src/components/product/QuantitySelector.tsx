import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  FadeIn,
  SlideInDown,
  SlideOutUp,
  Easing,
} from 'react-native-reanimated';
import { lightHaptic } from '../../utils/haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type QuantitySelectorProps = {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  min?: number;
  max?: number;
  size?: 'small' | 'medium' | 'large';
};

export function QuantitySelector({
  quantity,
  onQuantityChange,
  min = 1,
  max = 99,
  size = 'medium',
}: QuantitySelectorProps) {
  const minusScale = useSharedValue(1);
  const plusScale = useSharedValue(1);
  const numberScale = useSharedValue(1);

  const sizeConfig = {
    small: { button: 32, icon: 16, fontSize: 14, height: 32 },
    medium: { button: 40, icon: 20, fontSize: 16, height: 40 },
    large: { button: 48, icon: 24, fontSize: 18, height: 48 },
  };

  const config = sizeConfig[size];

  const canDecrement = quantity > min;
  const canIncrement = quantity < max;

  const handleDecrement = () => {
    if (!canDecrement) return;

    lightHaptic();

    minusScale.value = withSequence(
      withTiming(0.9, { duration: 80, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 150, easing: Easing.out(Easing.cubic) })
    );

    numberScale.value = withSequence(
      withTiming(0.9, { duration: 80, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 150, easing: Easing.out(Easing.cubic) })
    );

    onQuantityChange(quantity - 1);
  };

  const handleIncrement = () => {
    if (!canIncrement) return;

    lightHaptic();

    plusScale.value = withSequence(
      withTiming(0.9, { duration: 80, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 150, easing: Easing.out(Easing.cubic) })
    );

    numberScale.value = withSequence(
      withTiming(0.9, { duration: 80, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 150, easing: Easing.out(Easing.cubic) })
    );

    onQuantityChange(quantity + 1);
  };

  const minusAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: minusScale.value }],
  }));

  const plusAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: plusScale.value }],
  }));

  const numberAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: numberScale.value }],
  }));

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      style={[styles.container, { height: config.height }]}
    >
      <AnimatedPressable
        onPress={handleDecrement}
        disabled={!canDecrement}
        style={[
          styles.button,
          {
            width: config.button,
            height: config.button,
            borderTopLeftRadius: 12,
            borderBottomLeftRadius: 12,
          },
          !canDecrement && styles.buttonDisabled,
          minusAnimatedStyle,
        ]}
      >
        <Ionicons
          name="remove"
          size={config.icon}
          color={canDecrement ? '#1f2937' : '#d1d5db'}
        />
      </AnimatedPressable>

      <View style={[styles.quantityContainer, { minWidth: config.button * 1.2 }]}>
        <Animated.View style={numberAnimatedStyle}>
          <Animated.Text
            key={quantity}
            entering={SlideInDown.duration(150)}
            exiting={SlideOutUp.duration(150)}
            style={[styles.quantity, { fontSize: config.fontSize }]}
          >
            {quantity}
          </Animated.Text>
        </Animated.View>
      </View>

      <AnimatedPressable
        onPress={handleIncrement}
        disabled={!canIncrement}
        style={[
          styles.button,
          {
            width: config.button,
            height: config.button,
            borderTopRightRadius: 12,
            borderBottomRightRadius: 12,
          },
          !canIncrement && styles.buttonDisabled,
          plusAnimatedStyle,
        ]}
      >
        <Ionicons
          name="add"
          size={config.icon}
          color={canIncrement ? '#1f2937' : '#d1d5db'}
        />
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    overflow: 'hidden',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  quantityContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    height: '100%',
    paddingHorizontal: 8,
    overflow: 'hidden',
  },
  quantity: {
    fontWeight: '700',
    color: '#1f2937',
  },
});
