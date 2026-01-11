import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, Easing } from 'react-native-reanimated';
import { useCollapsible } from '../../hooks/useCollapsible';
import { COLORS, SHADOWS } from '../../constants/theme';

type DescriptionCardProps = {
  description: string;
  animationDelay?: number;
};

export function DescriptionCard({
  description,
  animationDelay = 300,
}: DescriptionCardProps) {
  const {
    toggle,
    handleContentLayout,
    containerAnimatedStyle,
    chevronAnimatedStyle,
  } = useCollapsible({ initialExpanded: true });

  return (
    <Animated.View
      entering={FadeInDown.delay(animationDelay).duration(500).easing(Easing.out(Easing.cubic))}
      style={styles.card}
    >
      <Pressable onPress={toggle} style={styles.header}>
        <Text style={styles.title}>Description</Text>
        <Animated.View style={chevronAnimatedStyle}>
          <Ionicons name="chevron-down" size={22} color={COLORS.text.secondary} />
        </Animated.View>
      </Pressable>

      <Animated.View style={[styles.contentContainer, containerAnimatedStyle]}>
        <Text style={styles.description} onLayout={handleContentLayout}>
          {description}
        </Text>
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
  contentContainer: {
    overflow: 'hidden',
    marginTop: 12,
  },
  description: {
    fontSize: 15,
    color: COLORS.text.tertiary,
    lineHeight: 24,
  },
});
