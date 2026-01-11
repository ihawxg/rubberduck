import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown, Easing } from 'react-native-reanimated';

type PriceDisplayProps = {
  price: number;
  discountPercentage?: number;
  showSavings?: boolean;
  size?: 'small' | 'medium' | 'large';
  animationDelay?: number;
};

export function PriceDisplay({
  price,
  discountPercentage = 0,
  showSavings = true,
  size = 'large',
  animationDelay = 0,
}: PriceDisplayProps) {
  const hasDiscount = discountPercentage > 0;
  const originalPrice = hasDiscount
    ? price / (1 - discountPercentage / 100)
    : price;
  const savings = originalPrice - price;

  const sizeConfig = {
    small: {
      priceSize: 24,
      originalSize: 14,
      badgeSize: 12,
      savingsSize: 11,
    },
    medium: {
      priceSize: 28,
      originalSize: 16,
      badgeSize: 13,
      savingsSize: 12,
    },
    large: {
      priceSize: 34,
      originalSize: 18,
      badgeSize: 14,
      savingsSize: 13,
    },
  };

  const config = sizeConfig[size];

  return (
    <Animated.View
      entering={FadeInDown.delay(animationDelay).duration(400).easing(Easing.out(Easing.cubic))}
      style={styles.container}
    >
      <View style={styles.priceRow}>
        <Text style={[styles.price, { fontSize: config.priceSize }]}>
          ${price.toFixed(2)}
        </Text>

        {hasDiscount && (
          <>
            <Text style={[styles.originalPrice, { fontSize: config.originalSize }]}>
              ${originalPrice.toFixed(2)}
            </Text>
            <View style={styles.discountBadge}>
              <Text style={[styles.discountText, { fontSize: config.badgeSize }]}>
                -{Math.round(discountPercentage)}%
              </Text>
            </View>
          </>
        )}
      </View>

      {hasDiscount && showSavings && (
        <Animated.View
          entering={FadeInDown.delay(animationDelay + 100).duration(250)}
          style={styles.savingsRow}
        >
          <View style={styles.savingsBadge}>
            <Text style={[styles.savingsText, { fontSize: config.savingsSize }]}>
              You save ${savings.toFixed(2)}
            </Text>
          </View>
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  price: {
    fontWeight: '800',
    color: '#1f2937',
    letterSpacing: -0.5,
  },
  originalPrice: {
    color: '#9ca3af',
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
  discountBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  discountText: {
    fontWeight: '700',
    color: '#16a34a',
  },
  savingsRow: {
    flexDirection: 'row',
  },
  savingsBadge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  savingsText: {
    fontWeight: '600',
    color: '#d97706',
  },
});
