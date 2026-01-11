import { useEffect } from 'react';
import { Dimensions } from 'react-native';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { DURATIONS } from '../constants/animations';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export function useLogoutAnimations(visible: boolean, showTransition: boolean) {
  const backdropOpacity = useSharedValue(0);
  const modalScale = useSharedValue(0.9);
  const modalOpacity = useSharedValue(0);
  const modalTranslateY = useSharedValue(20);
  const iconScale = useSharedValue(0.8);
  const cancelButtonScale = useSharedValue(1);
  const formElementsOpacity = useSharedValue(1);

  const buttonScale = useSharedValue(1);
  const buttonWidth = useSharedValue((SCREEN_WIDTH - 48 - 56 - 12) / 2);
  const buttonRadius = useSharedValue(14);
  const successScale = useSharedValue(0);

  useEffect(() => {
    if (visible && !showTransition) {
      backdropOpacity.value = withTiming(1, { duration: 250 });
      modalScale.value = withTiming(1, {
        duration: DURATIONS.normal,
        easing: Easing.out(Easing.ease),
      });
      modalOpacity.value = withTiming(1, { duration: DURATIONS.fast });
      modalTranslateY.value = withTiming(0, {
        duration: DURATIONS.normal,
        easing: Easing.out(Easing.ease),
      });
      iconScale.value = withDelay(
        150,
        withTiming(1, { duration: 250, easing: Easing.out(Easing.back(1.3)) })
      );
      formElementsOpacity.value = 1;
      buttonWidth.value = (SCREEN_WIDTH - 48 - 56 - 12) / 2;
      buttonRadius.value = 14;
      successScale.value = 0;
    } else if (!visible) {
      backdropOpacity.value = withTiming(0, { duration: DURATIONS.fast });
      modalScale.value = withTiming(0.9, { duration: DURATIONS.fast });
      modalOpacity.value = withTiming(0, { duration: 150 });
      modalTranslateY.value = withTiming(20, { duration: DURATIONS.fast });
      iconScale.value = 0.8;
      formElementsOpacity.value = 1;
      buttonWidth.value = (SCREEN_WIDTH - 48 - 56 - 12) / 2;
      buttonRadius.value = 14;
      successScale.value = 0;
    }
  }, [
    visible,
    showTransition,
    backdropOpacity,
    modalScale,
    modalOpacity,
    modalTranslateY,
    iconScale,
    formElementsOpacity,
    buttonWidth,
    buttonRadius,
    successScale,
  ]);

  const animateConfirmPress = () => {
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
  };

  const animateButtonMorph = () => {
    buttonWidth.value = withTiming(56, {
      duration: DURATIONS.normal,
      easing: Easing.inOut(Easing.ease),
    });
    buttonRadius.value = withTiming(28, {
      duration: DURATIONS.normal,
      easing: Easing.inOut(Easing.ease),
    });
    successScale.value = withDelay(250, withTiming(1, { duration: DURATIONS.fast }));
  };

  const animateFadeOutForm = () => {
    formElementsOpacity.value = withDelay(
      300,
      withTiming(0, { duration: DURATIONS.normal })
    );
  };

  const animateFadeOutModal = () => {
    backdropOpacity.value = withTiming(0, { duration: 250 });
    modalOpacity.value = withTiming(0, { duration: 250 });
  };

  const animateCancelPress = () => {
    cancelButtonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
  };

  const animateClose = () => {
    backdropOpacity.value = withTiming(0, { duration: DURATIONS.fast });
    modalScale.value = withTiming(0.9, { duration: DURATIONS.fast });
    modalOpacity.value = withTiming(0, { duration: DURATIONS.fast });
  };

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const modalStyle = useAnimatedStyle(() => ({
    opacity: modalOpacity.value,
    transform: [{ scale: modalScale.value }, { translateY: modalTranslateY.value }],
  }));

  const modalIconStyle = useAnimatedStyle(() => ({
    opacity: formElementsOpacity.value,
    transform: [{ scale: iconScale.value }],
  }));

  const formStyle = useAnimatedStyle(() => ({
    opacity: formElementsOpacity.value,
  }));

  const cancelButtonStyle = useAnimatedStyle(() => ({
    opacity: formElementsOpacity.value,
    transform: [{ scale: cancelButtonScale.value }],
  }));

  const confirmButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
    width: buttonWidth.value,
    borderRadius: buttonRadius.value,
  }));

  const successIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: successScale.value }],
    opacity: successScale.value,
  }));

  const buttonTextStyle = useAnimatedStyle(() => ({
    opacity: interpolate(successScale.value, [0, 1], [1, 0]),
  }));

  return {
    animateConfirmPress,
    animateButtonMorph,
    animateFadeOutForm,
    animateFadeOutModal,
    animateCancelPress,
    animateClose,
    backdropStyle,
    modalStyle,
    modalIconStyle,
    formStyle,
    cancelButtonStyle,
    confirmButtonStyle,
    successIconStyle,
    buttonTextStyle,
  };
}
