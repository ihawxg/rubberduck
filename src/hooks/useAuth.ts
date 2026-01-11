import { useAuthStore } from '../stores/authStore';

export function useAuth() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const isValidating = useAuthStore((s) => s.isValidating);
  const logout = useAuthStore((s) => s.logout);
  const refreshAuth = useAuthStore((s) => s.refreshAuth);

  return {
    isAuthenticated: !!accessToken,
    isLoading,
    isHydrated,
    isValidating,
    token: accessToken,
    user,
    logout,
    refreshAuth,
  };
}
