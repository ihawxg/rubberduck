import { View, StyleSheet } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import type { ViewMode } from '../../types/filters';

type ProductSkeletonProps = {
  viewMode: ViewMode;
  count?: number;
};

function ListSkeletonCard({ index }: { index: number }) {
  return (
    <Animated.View entering={FadeIn.delay(index * 50).duration(200)} style={styles.listCard}>
      <View style={[styles.listImage, styles.skeleton]} />
      <View style={styles.listContent}>
        <View style={[styles.skeletonText, { width: '80%' }]} />
        <View style={[styles.skeletonText, { width: '40%', marginTop: 8 }]} />
      </View>
    </Animated.View>
  );
}

function GridSkeletonCard({ index }: { index: number }) {
  return (
    <Animated.View entering={FadeIn.delay(index * 50).duration(200)} style={styles.gridCard}>
      <View style={[styles.gridImage, styles.skeleton]} />
      <View style={styles.gridContent}>
        <View style={[styles.skeletonText, { width: '80%' }]} />
        <View style={[styles.skeletonText, { width: '40%', marginTop: 8 }]} />
      </View>
    </Animated.View>
  );
}

export function ProductSkeleton({ viewMode, count = 5 }: ProductSkeletonProps) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (viewMode === 'grid') {
    return (
      <View style={styles.gridContainer}>
        {items.map((i) => (
          <GridSkeletonCard key={i} index={i} />
        ))}
      </View>
    );
  }

  return (
    <View>
      {items.map((i) => (
        <ListSkeletonCard key={i} index={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  listCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  listImage: {
    width: 90,
    height: 90,
    borderRadius: 8,
  },
  listContent: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  gridCard: {
    flex: 1,
    minWidth: '45%',
    maxWidth: '50%',
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    height: 140,
  },
  gridContent: {
    padding: 12,
  },
  skeleton: {
    backgroundColor: '#e5e7eb',
  },
  skeletonText: {
    height: 14,
    borderRadius: 4,
    backgroundColor: '#e5e7eb',
  },
});
