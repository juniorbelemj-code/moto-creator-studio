const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://appcanaabackend-production.up.railway.app';
const TENANT_NAME = import.meta.env.VITE_TENANT_NAME || 'development.com.br';

import { decodeJwt, DecodedJwt } from '../lib/jwt';
import { secureStorage } from '../lib/secureStorage';

export interface SignInRequest {
  role: number;
  username: string;
  password: string;
  tenantName: string;
}

export interface SignInResponse {
  token: string;
  refreshToken: string;
}

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: string;
  company?: string;
  tenant_key: string;
}

export const authAPI = {
  signIn: async (credentials: SignInRequest): Promise<SignInResponse> => {
    const response = await fetch(`${API_BASE_URL}/v1/Auth/SignIn`, {
      method: 'POST',
      headers: {
        'accept': '*/*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error('Falha na autenticação');
    }

    return response.json();
  },

  signOut: () => {
    secureStorage.removeItem('auth_token');
    secureStorage.removeItem('refresh_token');
    secureStorage.removeItem('auth_user');
    secureStorage.clear();
  },

  decodeToken: (token: string): AuthUser | null => {
    try {
      const decoded = decodeJwt(token);
      return {
        id: decoded.id,
        email: decoded.email,
        displayName: decoded.displayName,
        role: decoded.role,
        company: decoded.company,
        tenant_key: decoded.tenant_key,
      };
    } catch (error) {
      console.error('Erro ao decodificar token:', error);
      return null;
    }
  },

  getStoredToken: (): string | null => {
    return secureStorage.getItem('auth_token');
  },

  getStoredRefreshToken: (): string | null => {
    return secureStorage.getItem('refresh_token');
  },

  getStoredUser: (): AuthUser | null => {
    const user = secureStorage.getItem('auth_user');
    return user ? JSON.parse(user) : null;
  },

  saveTokens: (token: string, refreshToken: string) => {
    secureStorage.setItem('auth_token', token);
    secureStorage.setItem('refresh_token', refreshToken);
    const user = authAPI.decodeToken(token);
    if (user) {
      secureStorage.setItem('auth_user', JSON.stringify(user));
    }
  },

  isTokenExpired: (token: string): boolean => {
    try {
      const decoded = decodeJwt(token);
      const exp = decoded.raw.exp;
      if (!exp) return true;
      return exp * 1000 < Date.now();
    } catch {
      return true;
    }
  },
};
