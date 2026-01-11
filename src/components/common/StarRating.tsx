import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type StarRatingProps = {
  rating: number;
  size?: 'small' | 'medium';
};

export function StarRating({ rating, size = 'small' }: StarRatingProps) {
  const isSmall = size === 'small';

  return (
    <View style={[styles.container, isSmall ? styles.containerSmall : styles.containerMedium]}>
      <Ionicons name="star" size={isSmall ? 12 : 14} color="#f59e0b" />
      <Text style={[styles.value, isSmall ? styles.valueSmall : styles.valueMedium]}>
        {rating.toFixed(1)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    borderRadius: 4,
    gap: 2,
  },
  containerSmall: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  containerMedium: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  value: {
    fontWeight: '600',
    color: '#b45309',
    marginLeft: 2,
  },
  valueSmall: {
    fontSize: 11,
  },
  valueMedium: {
    fontSize: 13,
  },
});
