import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { SlideInDown, Easing } from 'react-native-reanimated';
import { AddToCartButton } from './AddToCartButton';

type FloatingCartBarProps = {
  price: number;
  discountPercentage?: number;
  quantity: number;
  stock: number;
  onAddToCart: () => Promise<void> | void;
};

export const CART_BAR_HEIGHT = 80;

export function FloatingCartBar({
  price,
  discountPercentage = 0,
  quantity,
  stock,
  onAddToCart,
}: FloatingCartBarProps) {
  const insets = useSafeAreaInsets();

  const totalPrice = price * quantity;
  const isOutOfStock = stock === 0;

  const hasDiscount = discountPercentage > 0;
  const originalPrice = hasDiscount
    ? price / (1 - discountPercentage / 100)
    : price;
  const totalOriginal = originalPrice * quantity;

  return (
    <Animated.View
      entering={SlideInDown.delay(400).duration(500).easing(Easing.out(Easing.cubic))}
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 16) + 8 }
      ]}
    >
      <View style={styles.priceSection}>
        <Text style={styles.priceLabel}>Total</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${totalPrice.toFixed(2)}</Text>
          {hasDiscount && quantity > 0 && (
            <Text style={styles.originalPrice}>
              ${totalOriginal.toFixed(2)}
            </Text>
          )}
        </View>
      </View>

      <AddToCartButton
        onPress={onAddToCart}
        disabled={isOutOfStock}
        disabledText="Out of Stock"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  priceSection: {
    flex: 1,
    marginRight: 16,
  },
  priceLabel: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
    marginBottom: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1f2937',
    letterSpacing: -0.5,
  },
  originalPrice: {
    fontSize: 14,
    color: '#d1d5db',
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
});
