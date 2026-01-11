import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { lightHaptic, mediumHaptic } from '../../utils/haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type SolidHeaderProps = {
  title: string;
  onWishlistChange?: (isWishlisted: boolean) => void;
};

export const HEADER_HEIGHT = 56;

export function SolidHeader({ title, onWishlistChange }: SolidHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const backScale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const handleBack = () => {
    lightHaptic();
    backScale.value = withTiming(0.95, { duration: 100, easing: Easing.out(Easing.cubic) });
    setTimeout(() => {
      backScale.value = withTiming(1, { duration: 150, easing: Easing.out(Easing.cubic) });
    }, 100);
    router.back();
  };

  const handleWishlist = () => {
    mediumHaptic();
    const newValue = !isWishlisted;
    setIsWishlisted(newValue);
    onWishlistChange?.(newValue);

    heartScale.value = withTiming(1.15, { duration: 150, easing: Easing.out(Easing.cubic) });
    setTimeout(() => {
      heartScale.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.cubic) });
    }, 150);
  };

  const backAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: backScale.value }],
  }));

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  return (
    <Animated.View
      entering={FadeIn.duration(300)}
      style={[
        styles.container,
        { paddingTop: insets.top, height: HEADER_HEIGHT + insets.top }
      ]}
    >
      <AnimatedPressable
        onPress={handleBack}
        style={[styles.iconButton, backAnimatedStyle]}
      >
        <Ionicons name="chevron-back" size={24} color="#1f2937" />
      </AnimatedPressable>

      <View style={styles.titleContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <AnimatedPressable
        onPress={handleWishlist}
        style={[styles.iconButton, heartAnimatedStyle]}
      >
        <Ionicons
          name={isWishlisted ? 'heart' : 'heart-outline'}
          size={22}
          color={isWishlisted ? '#ef4444' : '#1f2937'}
        />
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
  titleContainer: {
    flex: 1,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
  },
});
