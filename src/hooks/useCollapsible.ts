import { useState, useCallback } from 'react';
import { LayoutChangeEvent } from 'react-native';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { lightHaptic } from '../utils/haptics';
import { DURATIONS } from '../constants/animations';

type UseCollapsibleOptions = {
  initialExpanded?: boolean;
};

export function useCollapsible({ initialExpanded = false }: UseCollapsibleOptions = {}) {
  const [isExpanded, setIsExpanded] = useState(initialExpanded);
  const [contentHeight, setContentHeight] = useState(0);
  const [isMeasured, setIsMeasured] = useState(false);

  const animatedHeight = useSharedValue(initialExpanded ? -1 : 0);
  const arrowRotation = useSharedValue(initialExpanded ? 180 : 0);

  const handleContentLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { height } = event.nativeEvent.layout;
      if (height > 0 && !isMeasured) {
        setContentHeight(height);
        setIsMeasured(true);
        if (initialExpanded) {
          animatedHeight.value = height;
        }
      }
    },
    [isMeasured, initialExpanded, animatedHeight]
  );

  const toggle = useCallback(() => {
    lightHaptic();
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);

    animatedHeight.value = withTiming(newExpanded ? contentHeight : 0, {
      duration: DURATIONS.normal,
      easing: Easing.out(Easing.cubic),
    });

    arrowRotation.value = withTiming(newExpanded ? 180 : 0, {
      duration: DURATIONS.normal,
      easing: Easing.out(Easing.cubic),
    });
  }, [isExpanded, contentHeight, animatedHeight, arrowRotation]);

  const containerAnimatedStyle = useAnimatedStyle(() => {
    if (animatedHeight.value < 0) {
      return { opacity: 1 };
    }
    return {
      height: animatedHeight.value,
      opacity: animatedHeight.value > 0 ? 1 : 0,
    };
  });

  const chevronAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${arrowRotation.value}deg` }],
  }));

  return {
    isExpanded,
    isMeasured,
    toggle,
    handleContentLayout,
    containerAnimatedStyle,
    chevronAnimatedStyle,
  };
}
