import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, Easing } from 'react-native-reanimated';
import { useCollapsible } from '../../hooks/useCollapsible';
import { COLORS, SHADOWS } from '../../constants/theme';

type DetailItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
};

type SpecsCardProps = {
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

function buildDetails(props: SpecsCardProps): DetailItem[] {
  const { sku, weight, warranty, shipping, returnPolicy, dimensions } = props;
  const details: DetailItem[] = [];

  if (sku) {
    details.push({ icon: 'barcode-outline', label: 'SKU', value: sku });
  }
  if (weight) {
    details.push({ icon: 'scale-outline', label: 'Weight', value: `${weight}g` });
  }
  if (warranty) {
    details.push({ icon: 'shield-checkmark-outline', label: 'Warranty', value: warranty });
  }
  if (shipping) {
    details.push({ icon: 'car-outline', label: 'Shipping', value: shipping });
  }
  if (returnPolicy) {
    details.push({ icon: 'refresh-outline', label: 'Returns', value: returnPolicy });
  }
  if (dimensions) {
    details.push({
      icon: 'cube-outline',
      label: 'Dimensions',
      value: `${dimensions.width} × ${dimensions.height} × ${dimensions.depth} cm`,
    });
  }

  return details;
}

function DetailRow({ detail, isLast }: { detail: DetailItem; isLast: boolean }) {
  return (
    <View style={[styles.listItem, isLast && styles.lastItem]}>
      <View style={styles.iconContainer}>
        <Ionicons name={detail.icon} size={20} color={COLORS.text.secondary} />
      </View>
      <Text style={styles.label}>{detail.label}</Text>
      <Text style={styles.value}>{detail.value}</Text>
    </View>
  );
}

export function SpecsCard(props: SpecsCardProps) {
  const { animationDelay = 400 } = props;
  const details = buildDetails(props);

  const {
    isMeasured,
    toggle,
    handleContentLayout,
    containerAnimatedStyle,
    chevronAnimatedStyle,
  } = useCollapsible({ initialExpanded: false });

  if (details.length === 0) return null;

  return (
    <Animated.View
      entering={FadeInDown.delay(animationDelay).duration(500).easing(Easing.out(Easing.cubic))}
      style={styles.card}
    >
      <Pressable onPress={toggle} style={styles.header}>
        <Text style={styles.title}>Product Details</Text>
        <Animated.View style={chevronAnimatedStyle}>
          <Ionicons name="chevron-down" size={22} color={COLORS.text.secondary} />
        </Animated.View>
      </Pressable>

      {!isMeasured && (
        <View style={styles.hiddenMeasure} pointerEvents="none">
          <View onLayout={handleContentLayout}>
            {details.map((detail, index) => (
              <DetailRow
                key={detail.label}
                detail={detail}
                isLast={index === details.length - 1}
              />
            ))}
          </View>
        </View>
      )}

      <Animated.View style={[styles.contentContainer, containerAnimatedStyle]}>
        {details.map((detail, index) => (
          <DetailRow
            key={detail.label}
            detail={detail}
            isLast={index === details.length - 1}
          />
        ))}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background.primary,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
    ...SHADOWS.elevated,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 28,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text.primary,
    lineHeight: 24,
  },
  hiddenMeasure: {
    position: 'absolute',
    opacity: 0,
    left: 16,
    right: 16,
    top: 52,
  },
  contentContainer: {
    overflow: 'hidden',
    marginTop: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background.tertiary,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  label: {
    fontSize: 14,
    color: COLORS.text.secondary,
    flex: 1,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.primary,
    textAlign: 'right',
    maxWidth: '50%',
  },
});
