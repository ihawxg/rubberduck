import { RefObject } from 'react';
import { View, TextInput, Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated from 'react-native-reanimated';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onBack: () => void;
  onClear: () => void;
  inputRef?: RefObject<TextInput | null>;
  animatedStyle?: StyleProp<ViewStyle>;
  pointerEvents?: 'auto' | 'none' | 'box-none' | 'box-only';
};

export function SearchBar({
  value,
  onChangeText,
  onBack,
  onClear,
  inputRef,
  animatedStyle,
  pointerEvents = 'auto',
}: SearchBarProps) {
  return (
    <Animated.View style={[styles.container, animatedStyle]} pointerEvents={pointerEvents}>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Ionicons name="arrow-back" size={20} color="#374151" />
      </Pressable>
      <View style={styles.inputWrapper}>
        <Ionicons name="search-outline" size={18} color="#9ca3af" style={styles.icon} />
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Search products..."
          placeholderTextColor="#9ca3af"
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={() => inputRef?.current?.blur()}
        />
        {value.length > 0 && (
          <Pressable onPress={onClear} style={styles.clearButton}>
            <Ionicons name="close-circle" size={18} color="#9ca3af" />
          </Pressable>
        )}
      </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#f3f4f6',
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
    paddingVertical: 0,
  },
  clearButton: {
    padding: 4,
  },
});
