import { create } from 'zustand';
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from '../lib/storage';
import { getCurrentUser, refreshTokens } from '../api/auth';
import { authEventEmitter } from '../lib/apiClient';
import { queryClient } from '../lib/queryClient';
import type { User, AuthTokens } from '../types/auth';

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isLoading: boolean;
  isHydrated: boolean;
  isValidating: boolean;
  setAuth: (tokens: AuthTokens, user?: User) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
  refreshAuth: () => Promise<boolean>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  isLoading: true,
  isHydrated: false,
  isValidating: false,

  setAuth: async (tokens: AuthTokens, user?: User) => {
    await setTokens(tokens.accessToken, tokens.refreshToken);
    set({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: user ?? get().user,
    });
  },

  logout: async () => {
    await clearTokens();
    queryClient.clear();
    set({
      accessToken: null,
      refreshToken: null,
      user: null,
    });
  },

  hydrate: async () => {
    try {
      set({ isLoading: true });

      const [accessToken, refreshToken] = await Promise.all([
        getAccessToken(),
        getRefreshToken(),
      ]);

      if (!accessToken || !refreshToken) {
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          isLoading: false,
          isHydrated: true,
        });
        return;
      }

      set({ accessToken, refreshToken, isValidating: true });

      try {
        const user = await getCurrentUser();
        set({
          user,
          isLoading: false,
          isHydrated: true,
          isValidating: false,
        });
      } catch {
        const refreshSuccess = await get().refreshAuth();

        if (!refreshSuccess) {
          await get().logout();
        }

        set({
          isLoading: false,
          isHydrated: true,
          isValidating: false,
        });
      }
    } catch {
      set({
        accessToken: null,
        refreshToken: null,
        user: null,
        isLoading: false,
        isHydrated: true,
        isValidating: false,
      });
    }
  },

  refreshAuth: async (): Promise<boolean> => {
    const { refreshToken } = get();

    if (!refreshToken) {
      return false;
    }

    try {
      const tokens = await refreshTokens(refreshToken);
      await setTokens(tokens.accessToken, tokens.refreshToken);

      const user = await getCurrentUser();

      set({
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        user,
      });

      return true;
    } catch {
      return false;
    }
  },
}));

authEventEmitter.on('FORCE_LOGOUT', () => {
  useAuthStore.getState().logout();
});
