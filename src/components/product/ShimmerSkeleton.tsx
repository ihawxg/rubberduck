import { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type ShimmerSkeletonProps = {
  width: number | `${number}%`;
  height: number;
  borderRadius?: number;
  style?: object;
};

export function ShimmerSkeleton({
  width,
  height,
  borderRadius = 8,
  style,
}: ShimmerSkeletonProps) {
  const shimmerTranslate = useSharedValue(-SCREEN_WIDTH);

  useEffect(() => {
    shimmerTranslate.value = withRepeat(
      withTiming(SCREEN_WIDTH * 2, {
        duration: 1500,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
      }),
      -1,
      false
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerTranslate.value }],
  }));

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius,
        },
        style,
      ]}
    >
      <Animated.View style={[styles.shimmerWrapper, shimmerStyle]}>
        <View style={styles.shimmerGradient}>
          <View style={styles.shimmerEdge} />
          <View style={styles.shimmerCenter} />
          <View style={styles.shimmerEdge} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e5e7eb',
    overflow: 'hidden',
  },
  shimmerWrapper: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: SCREEN_WIDTH,
  },
  shimmerGradient: {
    flex: 1,
    flexDirection: 'row',
  },
  shimmerEdge: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  shimmerCenter: {
    width: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
});
