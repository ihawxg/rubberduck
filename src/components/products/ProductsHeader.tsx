import { Text, Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated from 'react-native-reanimated';
import type { ViewMode } from '../../types/filters';

type ProductsHeaderProps = {
  viewMode: ViewMode;
  onViewModeToggle: () => void;
  onLogout: () => void;
  animatedStyle?: StyleProp<ViewStyle>;
};

export function ProductsHeader({
  viewMode,
  onViewModeToggle,
  onLogout,
  animatedStyle,
}: ProductsHeaderProps) {
  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Pressable style={styles.iconButton} onPress={onLogout}>
        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
      </Pressable>
      <Text style={styles.title}>Products</Text>
      <Pressable style={styles.iconButton} onPress={onViewModeToggle}>
        <Ionicons
          name={viewMode === 'list' ? 'grid-outline' : 'list-outline'}
          size={20}
          color="#374151"
        />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
  },
});
