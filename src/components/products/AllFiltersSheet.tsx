import { forwardRef, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SORT_OPTIONS } from '../../constants/filters';
import type { ProductFilters } from '../../types/filters';
import { lightHaptic } from '../../utils/haptics';

type AllFiltersSheetProps = {
  filters: ProductFilters;
  activeFiltersCount: number;
  onOpenCategory: () => void;
  onOpenSort: () => void;
  onClearAll: () => void;
  onDismiss: () => void;
};

export const AllFiltersSheet = forwardRef<BottomSheetModal, AllFiltersSheetProps>(
  (
    {
      filters,
      activeFiltersCount,
      onOpenCategory,
      onOpenSort,
      onClearAll,
      onDismiss,
    },
    ref
  ) => {
    const insets = useSafeAreaInsets();

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.5} />
      ),
      []
    );

    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={['90%']}
        enableDynamicSizing={false}
        enablePanDownToClose={false}
        enableHandlePanningGesture={false}
        enableContentPanningGesture={false}
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={styles.sheetIndicator}
        backgroundStyle={styles.sheetBackground}
      >
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={onDismiss}>
            <Ionicons name="chevron-back" size={24} color="#374151" />
          </Pressable>
          <Text style={styles.headerTitle}>Filters</Text>
          {activeFiltersCount > 0 ? (
            <Pressable style={styles.clearAllButton} onPress={onClearAll}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </Pressable>
          ) : (
            <View style={styles.headerSpacer} />
          )}
        </View>

        <BottomSheetScrollView style={styles.scrollContent}>
          <Pressable
            style={styles.filterRow}
            onPress={() => {
              lightHaptic();
              onOpenCategory();
            }}
          >
            <View style={styles.filterRowLeft}>
              <Ionicons name="grid-outline" size={20} color="#374151" />
              <Text style={styles.filterRowLabel}>Category</Text>
            </View>
            <View style={styles.filterRowRight}>
              {filters.category && (
                <Text style={styles.filterRowValue}>
                  {filters.category.charAt(0).toUpperCase() + filters.category.slice(1)}
                </Text>
              )}
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </View>
          </Pressable>

          <Pressable
            style={styles.filterRow}
            onPress={() => {
              lightHaptic();
              onOpenSort();
            }}
          >
            <View style={styles.filterRowLeft}>
              <Ionicons name="swap-vertical-outline" size={20} color="#374151" />
              <Text style={styles.filterRowLabel}>Sort By</Text>
            </View>
            <View style={styles.filterRowRight}>
              {filters.sortBy && filters.sortBy !== 'default' && (
                <Text style={styles.filterRowValue}>
                  {SORT_OPTIONS.find((o) => o.value === filters.sortBy)?.label}
                </Text>
              )}
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </View>
          </Pressable>
        </BottomSheetScrollView>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <Pressable style={styles.cancelButton} onPress={onDismiss}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </Pressable>
          <Pressable style={styles.applyButton} onPress={onDismiss}>
            <Text style={styles.applyButtonText}>Done</Text>
          </Pressable>
        </View>
      </BottomSheetModal>
    );
  }
);

const styles = StyleSheet.create({
  sheetIndicator: {
    backgroundColor: '#d1d5db',
    width: 40,
  },
  sheetBackground: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  clearAllButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  clearAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ef4444',
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  filterRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  filterRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterRowLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
  },
  filterRowValue: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  applyButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
