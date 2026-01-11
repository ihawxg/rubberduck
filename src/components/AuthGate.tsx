import { useEffect, useState, useCallback } from 'react';
import { StyleSheet } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useAuth } from '../hooks/useAuth';
import { SplashScreen } from './SplashScreen';
import { COLORS } from '../constants/theme';

type AuthGateProps = {
  children: React.ReactNode;
};

export function AuthGate({ children }: AuthGateProps) {
  const { isAuthenticated, isHydrated } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(true);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinTimeElapsed(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const shouldExitSplash = isHydrated && minTimeElapsed;

  useEffect(() => {
    if (!isHydrated) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(app)');
    }
  }, [isAuthenticated, isHydrated, segments, router]);

  return (
    <>
      {showSplash && (
        <SplashScreen
          visible={!shouldExitSplash}
          onComplete={handleSplashComplete}
        />
      )}
      {!showSplash && (
        <Animated.View style={styles.container} entering={FadeIn.duration(300)}>
          {children}
        </Animated.View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
});
