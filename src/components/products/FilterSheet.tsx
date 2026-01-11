import { forwardRef, useCallback, useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { lightHaptic } from '../../utils/haptics';

type FilterOption<T = string | number | undefined> = {
  value: T;
  label: string;
};

type FilterSheetProps<T = string | number | undefined> = {
  title: string;
  options: FilterOption<T>[];
  selectedValue?: T;
  onSelect: (value: T) => void;
  onDismiss: () => void;
};

export const FilterSheet = forwardRef<BottomSheetModal, FilterSheetProps>(
  ({ title, options, selectedValue, onSelect, onDismiss }, ref) => {
    const insets = useSafeAreaInsets();
    const [pendingValue, setPendingValue] = useState(selectedValue);

    useEffect(() => {
      setPendingValue(selectedValue);
    }, [selectedValue]);

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.5} />
      ),
      []
    );

    const handleOptionPress = (value: string | number | undefined) => {
      lightHaptic();
      setPendingValue(value);
    };

    const handleCancel = () => {
      setPendingValue(selectedValue);
      onDismiss();
    };

    const handleApply = () => {
      lightHaptic();
      onSelect(pendingValue);
      onDismiss();
    };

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
          <Pressable style={styles.backButton} onPress={handleCancel}>
            <Ionicons name="chevron-back" size={24} color="#374151" />
          </Pressable>
          <Text style={styles.headerTitle}>{title}</Text>
          <View style={styles.headerSpacer} />
        </View>

        <BottomSheetScrollView style={styles.scrollContent}>
          {options.map((option) => {
            const isActive = pendingValue === option.value;
            return (
              <Pressable
                key={String(option.value)}
                style={[styles.optionItem, isActive && styles.optionItemActive]}
                onPress={() => handleOptionPress(option.value)}
              >
                <Text style={[styles.optionText, isActive && styles.optionTextActive]}>
                  {option.label}
                </Text>
                {isActive && <Ionicons name="checkmark" size={20} color="#3b82f6" />}
              </Pressable>
            );
          })}
        </BottomSheetScrollView>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <Pressable style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </Pressable>
          <Pressable style={styles.applyButton} onPress={handleApply}>
            <Text style={styles.applyButtonText}>Apply</Text>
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
  scrollContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 4,
  },
  optionItemActive: {
    backgroundColor: '#eff6ff',
  },
  optionText: {
    fontSize: 16,
    color: '#374151',
  },
  optionTextActive: {
    color: '#3b82f6',
    fontWeight: '600',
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
