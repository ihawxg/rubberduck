export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type User = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

export type LoginResponse = AuthTokens & User;

export type RefreshResponse = AuthTokens;

export type AuthMeResponse = User;
