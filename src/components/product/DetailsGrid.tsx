import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, Easing } from 'react-native-reanimated';

type DetailItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
};

type DetailsGridProps = {
  sku?: string;
  weight?: number;
  warranty?: string;
  shipping?: string;
  returnPolicy?: string;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  animationDelay?: number;
};

export function DetailsGrid({
  sku,
  weight,
  warranty,
  shipping,
  returnPolicy,
  dimensions,
  animationDelay = 0,
}: DetailsGridProps) {
  const details: DetailItem[] = [];

  if (sku) {
    details.push({
      icon: 'barcode-outline',
      label: 'SKU',
      value: sku,
    });
  }

  if (weight) {
    details.push({
      icon: 'scale-outline',
      label: 'Weight',
      value: `${weight}g`,
    });
  }

  if (warranty) {
    details.push({
      icon: 'shield-checkmark-outline',
      label: 'Warranty',
      value: warranty,
    });
  }

  if (shipping) {
    details.push({
      icon: 'car-outline',
      label: 'Shipping',
      value: shipping,
    });
  }

  if (returnPolicy) {
    details.push({
      icon: 'refresh-outline',
      label: 'Returns',
      value: returnPolicy,
    });
  }

  if (dimensions) {
    details.push({
      icon: 'cube-outline',
      label: 'Dimensions',
      value: `${dimensions.width} × ${dimensions.height} × ${dimensions.depth} cm`,
    });
  }

  if (details.length === 0) return null;

  return (
    <View style={styles.container}>
      <Animated.Text
        entering={FadeInDown.delay(animationDelay).duration(300)}
        style={styles.title}
      >
        Product Details
      </Animated.Text>
      <View style={styles.grid}>
        {details.map((detail, index) => (
          <Animated.View
            key={detail.label}
            entering={FadeInDown.delay(animationDelay + (index + 1) * 60).duration(400).easing(Easing.out(Easing.cubic))}
            style={styles.item}
          >
            <View style={styles.iconContainer}>
              <Ionicons name={detail.icon} size={20} color="#6b7280" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.label}>{detail.label}</Text>
              <Text style={styles.value} numberOfLines={2}>{detail.value}</Text>
            </View>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  item: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f9fafb',
    padding: 14,
    borderRadius: 14,
    gap: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  value: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1f2937',
    lineHeight: 18,
  },
});
