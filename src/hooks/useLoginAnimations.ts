import { useEffect } from 'react';
import { Dimensions } from 'react-native';
import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withSequence,
  interpolate,
  interpolateColor,
  Easing,
} from 'react-native-reanimated';
import { DURATIONS } from '../constants/animations';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export function useLoginAnimations() {
  const logoScale = useSharedValue(0);
  const logoRotate = useSharedValue(0);

  const formOpacity = useSharedValue(0);
  const formTranslateY = useSharedValue(30);
  const formElementsOpacity = useSharedValue(1);

  const buttonScale = useSharedValue(1);
  const buttonWidth = useSharedValue(SCREEN_WIDTH - 48);
  const buttonRadius = useSharedValue(14);
  const successScale = useSharedValue(0);

  const usernameBorderColor = useSharedValue(0);
  const passwordBorderColor = useSharedValue(0);
  const usernameScale = useSharedValue(1);
  const passwordScale = useSharedValue(1);

  useEffect(() => {
    logoScale.value = withDelay(200, withSpring(1, { damping: 20, stiffness: 150 }));
    logoRotate.value = withDelay(
      200,
      withSequence(
        withTiming(-5, { duration: 150 }),
        withSpring(0, { damping: 15, stiffness: 150 })
      )
    );
    formOpacity.value = withDelay(400, withTiming(1, { duration: DURATIONS.verySlow }));
    formTranslateY.value = withDelay(
      400,
      withTiming(0, { duration: DURATIONS.slow, easing: Easing.out(Easing.ease) })
    );
  }, [formOpacity, formTranslateY, logoRotate, logoScale]);

  const setUsernameFocused = (focused: boolean) => {
    usernameBorderColor.value = withTiming(focused ? 1 : 0, { duration: DURATIONS.fast });
    usernameScale.value = withTiming(focused ? 1.01 : 1, { duration: 150 });
  };

  const setPasswordFocused = (focused: boolean) => {
    passwordBorderColor.value = withTiming(focused ? 1 : 0, { duration: DURATIONS.fast });
    passwordScale.value = withTiming(focused ? 1.01 : 1, { duration: 150 });
  };

  const animateButtonPress = () => {
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withSpring(1, { damping: 15 })
    );
  };

  const animateErrorShake = () => {
    buttonScale.value = withSequence(
      withTiming(1.02, { duration: 50 }),
      withTiming(0.98, { duration: 50 }),
      withTiming(1.02, { duration: 50 }),
      withTiming(0.98, { duration: 50 }),
      withSpring(1, { damping: 15 })
    );
  };

  const animateSuccess = () => {
    buttonWidth.value = withTiming(56, {
      duration: DURATIONS.normal,
      easing: Easing.inOut(Easing.ease),
    });
    buttonRadius.value = withTiming(28, {
      duration: DURATIONS.normal,
      easing: Easing.inOut(Easing.ease),
    });
    successScale.value = withDelay(250, withTiming(1, { duration: DURATIONS.fast }));

    formElementsOpacity.value = withDelay(
      400,
      withTiming(0, { duration: DURATIONS.normal })
    );
  };

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: formElementsOpacity.value,
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotate.value}deg` },
    ],
  }));

  const formAnimatedStyle = useAnimatedStyle(() => ({
    opacity: formOpacity.value * formElementsOpacity.value,
    transform: [{ translateY: formTranslateY.value }],
  }));

  const usernameInputStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(usernameBorderColor.value, [0, 1], ['#e5e7eb', '#3b82f6']),
    transform: [{ scale: usernameScale.value }],
    shadowOpacity: interpolate(usernameBorderColor.value, [0, 1], [0, 0.15]),
  }));

  const passwordInputStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(passwordBorderColor.value, [0, 1], ['#e5e7eb', '#3b82f6']),
    transform: [{ scale: passwordScale.value }],
    shadowOpacity: interpolate(passwordBorderColor.value, [0, 1], [0, 0.15]),
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
    width: buttonWidth.value,
    borderRadius: buttonRadius.value,
  }));

  const successAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: successScale.value }],
    opacity: successScale.value,
  }));

  return {
    setUsernameFocused,
    setPasswordFocused,
    animateButtonPress,
    animateErrorShake,
    animateSuccess,
    logoAnimatedStyle,
    formAnimatedStyle,
    usernameInputStyle,
    passwordInputStyle,
    buttonAnimatedStyle,
    successAnimatedStyle,
  };
}
