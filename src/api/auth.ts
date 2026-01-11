import axios from 'axios';
import apiClient from '../lib/apiClient';
import type {
  LoginResponse,
  RefreshResponse,
  AuthMeResponse,
} from '../types/auth';

const API_URL = 'https://dummyjson.com';

type LoginCredentials = {
  username: string;
  password: string;
};

export async function loginUser(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  const response = await axios.post<LoginResponse>(
    `${API_URL}/auth/login`,
    credentials,
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  return response.data;
}

export async function getCurrentUser(): Promise<AuthMeResponse> {
  const response = await apiClient.get<AuthMeResponse>('/auth/me');
  return response.data;
}

export async function refreshTokens(
  refreshToken: string
): Promise<RefreshResponse> {
  const response = await axios.post<RefreshResponse>(
    `${API_URL}/auth/refresh`,
    {
      refreshToken,
      expiresInMins: 60,
    },
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  return response.data;
}

export type { LoginCredentials, LoginResponse, RefreshResponse, AuthMeResponse };
