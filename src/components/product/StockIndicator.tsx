import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  FadeInDown,
  Easing,
} from 'react-native-reanimated';

type StockIndicatorProps = {
  stock: number;
  lowStockThreshold?: number;
  animationDelay?: number;
};

type StockStatus = 'high' | 'low' | 'out';

function getStockStatus(stock: number, threshold: number): StockStatus {
  if (stock === 0) return 'out';
  if (stock <= threshold) return 'low';
  return 'high';
}

const statusConfig = {
  high: {
    icon: 'checkmark-circle' as const,
    color: '#22c55e',
    bgColor: '#dcfce7',
    label: 'In Stock',
  },
  low: {
    icon: 'alert-circle' as const,
    color: '#f59e0b',
    bgColor: '#fef3c7',
    label: (stock: number) => `Only ${stock} left - Order soon!`,
  },
  out: {
    icon: 'close-circle' as const,
    color: '#ef4444',
    bgColor: '#fee2e2',
    label: 'Out of Stock',
  },
};

export function StockIndicator({
  stock,
  lowStockThreshold = 10,
  animationDelay = 0,
}: StockIndicatorProps) {
  const status = getStockStatus(stock, lowStockThreshold);
  const config = statusConfig[status];

  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(1);

  useEffect(() => {
    if (status === 'low') {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.15, { duration: 800 }),
          withTiming(1, { duration: 800 })
        ),
        -1,
        true
      );
      pulseOpacity.value = withRepeat(
        withSequence(
          withTiming(0.7, { duration: 800 }),
          withTiming(1, { duration: 800 })
        ),
        -1,
        true
      );
    } else {
      pulseScale.value = 1;
      pulseOpacity.value = 1;
    }
  }, [status]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  const label = status === 'low'
    ? statusConfig.low.label(stock)
    : config.label as string;

  return (
    <Animated.View
      entering={FadeInDown.delay(animationDelay).duration(400).easing(Easing.out(Easing.cubic))}
      style={[styles.container, { backgroundColor: config.bgColor }]}
    >
      <Animated.View style={status === 'low' ? pulseStyle : undefined}>
        <Ionicons name={config.icon} size={18} color={config.color} />
      </Animated.View>
      <Text style={[styles.text, { color: config.color }]}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});
