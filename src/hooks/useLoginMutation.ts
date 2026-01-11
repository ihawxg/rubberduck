import { useMutation } from '@tanstack/react-query';
import { loginUser, LoginResponse } from '../api/auth';

export function useLoginMutation() {
  return useMutation({
    mutationFn: loginUser,
  });
}

export type { LoginResponse };
