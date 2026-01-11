import { View, Pressable, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated from 'react-native-reanimated';
import { lightHaptic } from '../../utils/haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type FloatingActionsProps = {
  bottomInset: number;
  activeFiltersCount: number;
  onScrollToTop: () => void;
  onOpenFilters: () => void;
  scrollTopAnimatedStyle: StyleProp<ViewStyle>;
  filterPillAnimatedStyle: StyleProp<ViewStyle>;
  filterPillTextAnimatedStyle: StyleProp<TextStyle>;
};

export function FloatingActions({
  bottomInset,
  activeFiltersCount,
  onScrollToTop,
  onOpenFilters,
  scrollTopAnimatedStyle,
  filterPillAnimatedStyle,
  filterPillTextAnimatedStyle,
}: FloatingActionsProps) {
  return (
    <>
      <Animated.View
        style={[styles.fab, styles.fabLeft, { bottom: bottomInset + 20 }, scrollTopAnimatedStyle]}
      >
        <Pressable
          style={styles.fabButton}
          onPress={() => {
            lightHaptic();
            onScrollToTop();
          }}
        >
          <Ionicons name="arrow-up" size={24} color="#fff" />
        </Pressable>
      </Animated.View>

      <View style={[styles.fab, styles.fabRight, { bottom: bottomInset + 20 }]}>
        <AnimatedPressable
          style={[styles.filterPill, filterPillAnimatedStyle]}
          onPress={() => {
            lightHaptic();
            onOpenFilters();
          }}
        >
          <Animated.Text
            style={[styles.filterPillText, filterPillTextAnimatedStyle]}
            numberOfLines={1}
          >
            Filters
          </Animated.Text>
          <View style={styles.filterPillIconContainer}>
            <Ionicons name="options-outline" size={20} color="#fff" />
            {activeFiltersCount > 0 && (
              <View style={styles.filterPillBadge}>
                <Animated.Text style={styles.filterPillBadgeText}>
                  {activeFiltersCount}
                </Animated.Text>
              </View>
            )}
          </View>
        </AnimatedPressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
  },
  fabLeft: {
    left: 20,
  },
  fabRight: {
    right: 20,
  },
  fabButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3b82f6',
    height: 56,
    borderRadius: 28,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    overflow: 'hidden',
  },
  filterPillText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  filterPillIconContainer: {
    position: 'relative',
  },
  filterPillBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterPillBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
  },
});
