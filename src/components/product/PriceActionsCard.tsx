import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown, Easing } from 'react-native-reanimated';
import { PriceDisplay } from './PriceDisplay';
import { QuantitySelector } from './QuantitySelector';
import { StockIndicator } from './StockIndicator';

type PriceActionsCardProps = {
  price: number;
  discountPercentage: number;
  stock: number;
  quantity: number;
  onQuantityChange: (qty: number) => void;
  animationDelay?: number;
};

export function PriceActionsCard({
  price,
  discountPercentage,
  stock,
  quantity,
  onQuantityChange,
  animationDelay = 200,
}: PriceActionsCardProps) {
  return (
    <Animated.View
      entering={FadeInDown.delay(animationDelay).duration(500).easing(Easing.out(Easing.cubic))}
      style={styles.card}
    >
      <PriceDisplay
        price={price}
        discountPercentage={discountPercentage}
        showSavings
        size="large"
        animationDelay={0}
      />

      <View style={styles.divider} />

      <View style={styles.quantityRow}>
        <Text style={styles.quantityLabel}>Quantity</Text>
        <QuantitySelector
          quantity={quantity}
          onQuantityChange={onQuantityChange}
          min={1}
          max={Math.min(stock, 10)}
          size="medium"
        />
      </View>

      <View style={styles.stockRow}>
        <StockIndicator stock={stock} animationDelay={0} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginVertical: 16,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  quantityLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
  },
  stockRow: {
    marginTop: 4,
  },
});
