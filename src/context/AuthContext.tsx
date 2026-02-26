import React, { createContext, useCallback, useEffect, useState } from 'react';
import { authAPI, AuthUser, SignInRequest, SignInResponse } from '../api/auth';

export interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (credentials: SignInRequest) => Promise<void>;
  signOut: () => void;
  error: string | null;
  clearError: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Inicializar a partir do localStorage
  useEffect(() => {
    const storedToken = authAPI.getStoredToken();
    const storedUser = authAPI.getStoredUser();

    if (storedToken && storedUser) {
      if (!authAPI.isTokenExpired(storedToken)) {
        setToken(storedToken);
        setUser(storedUser);
      } else {
        // Token expirou, limpar
        authAPI.signOut();
      }
    }
    setIsLoading(false);
  }, []);

  const signIn = useCallback(async (credentials: SignInRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const response: SignInResponse = await authAPI.signIn(credentials);
      authAPI.saveTokens(response.token, response.refreshToken);

      const decodedUser = authAPI.decodeToken(response.token);
      setToken(response.token);
      setUser(decodedUser);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro na autenticação';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    authAPI.signOut();
    setToken(null);
    setUser(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isAuthenticated: !!token && !!user,
    signIn,
    signOut,
    error,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
