import { View, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShimmerSkeleton } from './ShimmerSkeleton';
import { HEADER_HEIGHT } from './SolidHeader';
import { CART_BAR_HEIGHT } from './FloatingCartBar';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = 16;
const IMAGE_SIZE = SCREEN_WIDTH - CARD_MARGIN * 2;

function SkeletonCard({ children, style }: { children: React.ReactNode; style?: object }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

export function ProductSkeleton() {
  const insets = useSafeAreaInsets();
  const headerPadding = HEADER_HEIGHT + insets.top + 8;
  const footerPadding = CART_BAR_HEIGHT + insets.bottom + 20;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top, height: HEADER_HEIGHT + insets.top }]}>
        <ShimmerSkeleton width={40} height={40} borderRadius={20} />
        <ShimmerSkeleton width={150} height={20} borderRadius={6} />
        <ShimmerSkeleton width={40} height={40} borderRadius={20} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: headerPadding, paddingBottom: footerPadding }
        ]}
        showsVerticalScrollIndicator={false}
      >
        <SkeletonCard style={styles.imageCard}>
          <ShimmerSkeleton width={IMAGE_SIZE} height={IMAGE_SIZE} borderRadius={0} />
          <View style={styles.paginationRow}>
            {[1, 2, 3, 4, 5].map((_, i) => (
              <ShimmerSkeleton
                key={i}
                width={i === 0 ? 24 : 8}
                height={8}
                borderRadius={4}
              />
            ))}
          </View>
        </SkeletonCard>

        <SkeletonCard>
          <View style={styles.priceRow}>
            <ShimmerSkeleton width={100} height={36} borderRadius={6} />
            <ShimmerSkeleton width={70} height={20} borderRadius={4} />
            <ShimmerSkeleton width={60} height={28} borderRadius={8} />
          </View>
          <ShimmerSkeleton width={120} height={24} borderRadius={6} style={styles.spacingMd} />
          <View style={styles.divider} />
          <View style={styles.quantityRow}>
            <ShimmerSkeleton width={70} height={18} borderRadius={4} />
            <ShimmerSkeleton width={120} height={40} borderRadius={12} />
          </View>
          <ShimmerSkeleton width={100} height={32} borderRadius={10} style={styles.spacingMd} />
        </SkeletonCard>

        <SkeletonCard>
          <ShimmerSkeleton width={100} height={22} borderRadius={4} />
          <ShimmerSkeleton width="100%" height={16} borderRadius={4} style={styles.spacingMd} />
          <ShimmerSkeleton width="100%" height={16} borderRadius={4} style={styles.spacingSm} />
          <ShimmerSkeleton width="70%" height={16} borderRadius={4} style={styles.spacingSm} />
          <ShimmerSkeleton width={80} height={16} borderRadius={4} style={styles.spacingMd} />
        </SkeletonCard>

        <SkeletonCard>
          <ShimmerSkeleton width={120} height={22} borderRadius={4} />
          <View style={styles.specsGrid}>
            {[1, 2, 3, 4].map((_, i) => (
              <View key={i} style={styles.specItem}>
                <ShimmerSkeleton width="100%" height={60} borderRadius={10} />
              </View>
            ))}
          </View>
        </SkeletonCard>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        <View style={styles.footerLeft}>
          <ShimmerSkeleton width={40} height={12} borderRadius={4} />
          <ShimmerSkeleton width={90} height={26} borderRadius={4} style={styles.spacingSm} />
        </View>
        <ShimmerSkeleton width={140} height={54} borderRadius={27} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafaf9',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginHorizontal: CARD_MARGIN,
    marginBottom: 10,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  imageCard: {
    padding: 0,
    overflow: 'hidden',
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginVertical: 16,
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  specItem: {
    width: '47%',
  },
  footer: {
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
  },
  footerLeft: {
    flex: 1,
  },
  spacingSm: {
    marginTop: 6,
  },
  spacingMd: {
    marginTop: 12,
  },
});
