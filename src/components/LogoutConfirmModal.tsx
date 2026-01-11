import { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { runOnJS } from 'react-native-reanimated';
import { lightHaptic, mediumHaptic, successHaptic } from '../utils/haptics';
import { useLogoutAnimations } from '../hooks/useLogoutAnimations';
import { LogoutTransition } from './LogoutTransition';
import { COLORS } from '../constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface LogoutConfirmModalProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function LogoutConfirmModal({ visible, onConfirm, onCancel }: LogoutConfirmModalProps) {
  const [showTransition, setShowTransition] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const {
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
  } = useLogoutAnimations(visible, showTransition);

  if (!visible && (showTransition || isLoggingOut)) {
    setShowTransition(false);
    setIsLoggingOut(false);
  }

  const handleConfirm = useCallback(() => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    mediumHaptic();

    animateConfirmPress();

    animateButtonMorph();

    animateFadeOutForm();

    setTimeout(() => {
      animateFadeOutModal();
    }, 500);

    setTimeout(() => {
      successHaptic();
      setShowTransition(true);
    }, 700);
  }, [isLoggingOut, animateConfirmPress, animateButtonMorph, animateFadeOutForm, animateFadeOutModal]);

  const handleTransitionComplete = useCallback(() => {
    onConfirm();
  }, [onConfirm]);

  const handleCancel = useCallback(() => {
    if (isLoggingOut) return;

    lightHaptic();
    animateCancelPress();
    animateClose();

    setTimeout(() => {
      runOnJS(onCancel)();
    }, 200);
  }, [onCancel, isLoggingOut, animateCancelPress, animateClose]);

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="none" statusBarTranslucent>
      <View style={styles.overlay}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={handleCancel} />
        </Animated.View>

        {!showTransition && (
          <Animated.View style={[styles.modal, modalStyle]}>
            <Animated.View style={[styles.modalIcon, modalIconStyle]}>
              <Ionicons name="log-out-outline" size={36} color={COLORS.error} />
            </Animated.View>

            <Animated.View style={formStyle}>
              <Text style={styles.title}>Leaving so soon?</Text>
              <Text style={styles.message}>Are you sure you want to log out?</Text>
            </Animated.View>

            <View style={styles.buttonContainer}>
              <AnimatedPressable
                style={[styles.button, styles.cancelButton, cancelButtonStyle]}
                onPress={handleCancel}
                disabled={isLoggingOut}
              >
                <Text style={styles.cancelButtonText}>Stay</Text>
              </AnimatedPressable>

              <AnimatedPressable
                style={[
                  styles.button,
                  styles.confirmButton,
                  confirmButtonStyle,
                  isLoggingOut && { backgroundColor: COLORS.success },
                ]}
                onPress={handleConfirm}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? (
                  <Animated.View style={successIconStyle}>
                    <Ionicons name="checkmark" size={28} color={COLORS.text.inverse} />
                  </Animated.View>
                ) : (
                  <Animated.View style={[styles.buttonContent, buttonTextStyle]}>
                    <Ionicons
                      name="log-out-outline"
                      size={18}
                      color={COLORS.text.inverse}
                      style={styles.buttonIcon}
                    />
                    <Text style={styles.confirmButtonText}>Log Out</Text>
                  </Animated.View>
                )}
              </AnimatedPressable>
            </View>
          </Animated.View>
        )}

        <LogoutTransition visible={showTransition} onComplete={handleTransitionComplete} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay.dark,
  },
  modal: {
    backgroundColor: COLORS.background.primary,
    borderRadius: 24,
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 24,
    width: SCREEN_WIDTH - 48,
    maxWidth: 360,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 40,
    elevation: 20,
  },
  modalIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fef2f2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 15,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.background.tertiary,
    borderRadius: 14,
  },
  confirmButton: {
    backgroundColor: COLORS.error,
    shadowColor: COLORS.error,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    marginRight: 6,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text.inverse,
  },
});
