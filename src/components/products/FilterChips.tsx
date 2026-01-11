import { Text, Pressable, ScrollView, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated from 'react-native-reanimated';
import { FILTER_CHIPS } from '../../constants/filters';

type FilterChipsProps = {
  getChipLabel: (chipId: string) => string;
  isChipActive: (chipId: string) => boolean;
  activeFiltersCount: number;
  onChipPress: (chipId: string) => void;
  onClearFilter: (chipId: string) => void;
  onClearAll: () => void;
  animatedStyle?: StyleProp<ViewStyle>;
  pointerEvents?: 'auto' | 'none' | 'box-none' | 'box-only';
};

export function FilterChips({
  getChipLabel,
  isChipActive,
  activeFiltersCount,
  onChipPress,
  onClearFilter,
  onClearAll,
  animatedStyle,
  pointerEvents = 'auto',
}: FilterChipsProps) {
  return (
    <Animated.View style={[styles.container, animatedStyle]} pointerEvents={pointerEvents}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {activeFiltersCount > 0 && (
          <Pressable style={styles.clearAllChip} onPress={onClearAll}>
            <Text style={styles.clearAllChipText}>Clear All</Text>
            <Ionicons name="close" size={14} color="#ef4444" />
          </Pressable>
        )}

        {FILTER_CHIPS.map((chip) => {
          const active = isChipActive(chip.id);
          return (
            <Pressable
              key={chip.id}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => onChipPress(chip.id)}
            >
              <Ionicons
                name={chip.icon}
                size={16}
                color={active ? '#fff' : '#374151'}
              />
              <Text
                style={[styles.chipText, active && styles.chipTextActive]}
                numberOfLines={1}
              >
                {getChipLabel(chip.id)}
              </Text>
              {active ? (
                <Pressable
                  style={styles.chipClearButton}
                  onPress={(e) => {
                    e.stopPropagation();
                    onClearFilter(chip.id);
                  }}
                  hitSlop={8}
                >
                  <Ionicons name="close-circle" size={16} color="#fff" />
                </Pressable>
              ) : (
                <Ionicons
                  name={chip.id === 'search' ? 'arrow-forward' : 'chevron-down'}
                  size={12}
                  color="#9ca3af"
                />
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  content: {
    gap: 8,
    flexDirection: 'row',
    paddingRight: 16,
  },
  clearAllChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fef2f2',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fecaca',
    gap: 6,
  },
  clearAllChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ef4444',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 6,
  },
  chipActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
    maxWidth: 100,
  },
  chipTextActive: {
    color: '#fff',
  },
  chipClearButton: {
    marginLeft: 2,
  },
});
