import { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import { loginSchema, LoginFormData } from '../../src/schemas/login';
import { useLoginMutation, LoginResponse } from '../../src/hooks/useLoginMutation';
import { useAuthStore } from '../../src/stores/authStore';
import { useLoginAnimations } from '../../src/hooks/useLoginAnimations';
import { lightHaptic, errorHaptic, successHaptic, mediumHaptic } from '../../src/utils/haptics';
import { FloatingShape, SuccessTransition } from '../../src/components/auth';
import { COLORS } from '../../src/constants/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { mutate: login, isPending } = useLoginMutation();
  const setAuth = useAuthStore((s) => s.setAuth);

  const passwordInputRef = useRef<TextInput>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const [loginResponse, setLoginResponse] = useState<LoginResponse | null>(null);

  const {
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
  } = useLoginAnimations();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const triggerSuccessAnimation = (response: LoginResponse) => {
    setIsSuccess(true);
    setLoginResponse(response);
    successHaptic();
    animateSuccess();

    setTimeout(() => {
      mediumHaptic();
      setShowTransition(true);
    }, 700);
  };

  const handleTransitionComplete = () => {
    if (loginResponse) {
      setAuth(
        {
          accessToken: loginResponse.accessToken,
          refreshToken: loginResponse.refreshToken,
        },
        {
          id: loginResponse.id,
          username: loginResponse.username,
          firstName: loginResponse.firstName,
          lastName: loginResponse.lastName,
          email: loginResponse.email ?? '',
          image: loginResponse.image,
        }
      );
    }
  };

  const onSubmit = (data: LoginFormData) => {
    lightHaptic();
    animateButtonPress();

    login(data, {
      onSuccess: (response) => {
        triggerSuccessAnimation(response);
      },
      onError: () => {
        errorHaptic();
        animateErrorShake();
        Alert.alert('Login Failed', 'Invalid username or password');
      },
    });
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.shapesContainer}>
        <FloatingShape
          size={120}
          color="rgba(59, 130, 246, 0.08)"
          initialX={-30}
          initialY={100}
          delay={0}
        />
        <FloatingShape
          size={80}
          color="rgba(59, 130, 246, 0.06)"
          initialX={SCREEN_WIDTH - 60}
          initialY={200}
          delay={500}
        />
        <FloatingShape
          size={60}
          color="rgba(147, 197, 253, 0.1)"
          initialX={50}
          initialY={SCREEN_HEIGHT - 300}
          delay={1000}
        />
        <FloatingShape
          size={100}
          color="rgba(59, 130, 246, 0.05)"
          initialX={SCREEN_WIDTH - 100}
          initialY={SCREEN_HEIGHT - 400}
          delay={1500}
        />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
                <View style={styles.logoInner}>
                  <Text style={styles.logoIcon}>🛒</Text>
                </View>
                <View style={styles.logoGlow} />
              </Animated.View>
            </View>

            <Animated.View style={[styles.form, formAnimatedStyle]}>
              <View style={styles.field}>
                <Text style={styles.label}>Username</Text>
                <Controller
                  control={control}
                  name="username"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Animated.View
                      style={[
                        styles.inputContainer,
                        usernameInputStyle,
                        errors.username && styles.inputError,
                      ]}
                    >
                      <Ionicons
                        name="person-outline"
                        size={20}
                        color={COLORS.text.muted}
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="Enter your username"
                        placeholderTextColor={COLORS.text.muted}
                        autoCapitalize="none"
                        autoCorrect={false}
                        returnKeyType="next"
                        onFocus={() => setUsernameFocused(true)}
                        onBlur={() => {
                          setUsernameFocused(false);
                          onBlur();
                        }}
                        onChangeText={onChange}
                        value={value}
                        onSubmitEditing={() => passwordInputRef.current?.focus()}
                        editable={!isSuccess}
                      />
                    </Animated.View>
                  )}
                />
                {errors.username && (
                  <Animated.Text entering={FadeIn.duration(200)} style={styles.error}>
                    {errors.username.message}
                  </Animated.Text>
                )}
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Password</Text>
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Animated.View
                      style={[
                        styles.inputContainer,
                        passwordInputStyle,
                        errors.password && styles.inputError,
                      ]}
                    >
                      <Ionicons
                        name="lock-closed-outline"
                        size={20}
                        color={COLORS.text.muted}
                        style={styles.inputIcon}
                      />
                      <TextInput
                        ref={passwordInputRef}
                        style={styles.input}
                        placeholder="Enter your password"
                        placeholderTextColor={COLORS.text.muted}
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        returnKeyType="done"
                        onFocus={() => setPasswordFocused(true)}
                        onBlur={() => {
                          setPasswordFocused(false);
                          onBlur();
                        }}
                        onChangeText={onChange}
                        value={value}
                        onSubmitEditing={handleSubmit(onSubmit)}
                        editable={!isSuccess}
                      />
                      <Pressable
                        onPress={() => {
                          lightHaptic();
                          setShowPassword(!showPassword);
                        }}
                        style={styles.eyeButton}
                        disabled={isSuccess}
                      >
                        <Ionicons
                          name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                          size={20}
                          color={COLORS.text.muted}
                        />
                      </Pressable>
                    </Animated.View>
                  )}
                />
                {errors.password && (
                  <Animated.Text entering={FadeIn.duration(200)} style={styles.error}>
                    {errors.password.message}
                  </Animated.Text>
                )}
              </View>

              <View style={styles.buttonContainer}>
                <AnimatedPressable
                  style={[
                    styles.button,
                    buttonAnimatedStyle,
                    isSuccess && { backgroundColor: COLORS.success },
                  ]}
                  onPress={handleSubmit(onSubmit)}
                  disabled={isPending || isSuccess}
                >
                  {isSuccess ? (
                    <Animated.View style={successAnimatedStyle}>
                      <Ionicons name="checkmark" size={28} color={COLORS.text.inverse} />
                    </Animated.View>
                  ) : isPending ? (
                    <View style={styles.loadingContainer}>
                      <Animated.View
                        style={styles.loadingDot}
                        entering={FadeIn.delay(0).duration(300)}
                      />
                      <Animated.View
                        style={styles.loadingDot}
                        entering={FadeIn.delay(150).duration(300)}
                      />
                      <Animated.View
                        style={styles.loadingDot}
                        entering={FadeIn.delay(300).duration(300)}
                      />
                    </View>
                  ) : (
                    <>
                      <Text style={styles.buttonText}>Sign In</Text>
                      <Ionicons
                        name="arrow-forward"
                        size={20}
                        color={COLORS.text.inverse}
                        style={styles.buttonArrow}
                      />
                    </>
                  )}
                </AnimatedPressable>
              </View>

              {!isSuccess && (
                <Animated.View
                  entering={SlideInUp.delay(800).duration(400)}
                  style={styles.demoHint}
                >
                  <Ionicons name="information-circle-outline" size={16} color={COLORS.text.secondary} />
                  <Text style={styles.demoHintText}>
                    Demo: <Text style={styles.demoCredential}>emilys</Text> /{' '}
                    <Text style={styles.demoCredential}>emilyspass</Text>
                  </Text>
                </Animated.View>
              )}
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <SuccessTransition
        visible={showTransition}
        onComplete={handleTransitionComplete}
        userData={loginResponse}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  shapesContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoContainer: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoInner: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  logoGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 28,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  logoIcon: {
    fontSize: 44,
  },
  form: {
    gap: 20,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border.light,
    borderRadius: 14,
    backgroundColor: COLORS.background.secondary,
    paddingHorizontal: 14,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 0,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: COLORS.text.primary,
  },
  inputError: {
    borderColor: COLORS.error,
    backgroundColor: '#fef2f2',
  },
  eyeButton: {
    padding: 4,
  },
  error: {
    fontSize: 12,
    color: COLORS.error,
    marginLeft: 4,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 12,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: 56,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonText: {
    color: COLORS.text.inverse,
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  buttonArrow: {
    marginLeft: 8,
  },
  loadingContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  loadingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.text.inverse,
  },
  demoHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    gap: 6,
  },
  demoHintText: {
    fontSize: 13,
    color: COLORS.text.secondary,
  },
  demoCredential: {
    fontWeight: '600',
    color: COLORS.primary,
  },
});
