import axios from 'axios';
import { useState } from 'react';

interface LoginResponse {
  token: string;
}

function isLoginResponse(value: unknown): value is LoginResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'token' in value &&
    typeof value.token === 'string' &&
    value.token.length > 0
  );
}

export const useLogin = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }): Promise<LoginResponse | null> => {
        setError(null);
        setIsLoading(true);
        
    try {
      const response = await axios.post<unknown>('/auth/login', {
        email,
        password,
      });

      if (!isLoginResponse(response.data)) {
        setError('Login response was invalid. Please try again.');
        return null;
      }

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('email', email);
      return response.data;
    } catch {
      setError('Login failed please try again');
            return null;
    } finally {
            setIsLoading(false);
        }
    };

  return { login, error, isLoading };
};
