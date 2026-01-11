import { ReactNode } from 'react';
import { ViewStyle, StyleSheet } from 'react-native';
import Animated, { FadeInDown, Easing } from 'react-native-reanimated';

type CardProps = {
  children: ReactNode;
  style?: ViewStyle;
  animationDelay?: number;
  noPadding?: boolean;
};

export function Card({
  children,
  style,
  animationDelay = 0,
  noPadding = false,
}: CardProps) {
  return (
    <Animated.View
      entering={FadeInDown.delay(animationDelay).duration(500).easing(Easing.out(Easing.cubic))}
      style={[
        styles.card,
        noPadding && styles.noPadding,
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  noPadding: {
    padding: 0,
  },
});
