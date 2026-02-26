import CryptoJS from 'crypto-js';

// Chave de criptografia derivada do ambiente
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'moto-creator-studio-default-key-2024';

export const secureStorage = {
  /**
   * Armazena um valor criptografado em sessionStorage
   * sessionStorage é mais seguro que localStorage (limpa ao fechar a aba)
   */
  setItem: (key: string, value: string): void => {
    try {
      const encrypted = CryptoJS.AES.encrypt(value, ENCRYPTION_KEY).toString();
      sessionStorage.setItem(key, encrypted);
    } catch (error) {
      console.error('Erro ao criptografar dado:', error);
    }
  },

  /**
   * Recupera e descriptografa um valor do sessionStorage
   */
  getItem: (key: string): string | null => {
    try {
      const encrypted = sessionStorage.getItem(key);
      if (!encrypted) return null;
      const decrypted = CryptoJS.AES.decrypt(encrypted, ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8);
      return decrypted || null;
    } catch (error) {
      console.error('Erro ao descriptografar dado:', error);
      return null;
    }
  },

  /**
   * Remove um item do sessionStorage
   */
  removeItem: (key: string): void => {
    sessionStorage.removeItem(key);
  },

  /**
   * Limpa todo o sessionStorage
   */
  clear: (): void => {
    sessionStorage.clear();
  },

  /**
   * Verifica se uma chave existe
   */
  hasItem: (key: string): boolean => {
    return sessionStorage.getItem(key) !== null;
  },
};

/**
 * Hash para proteger dados sensíveis (não reversível)
 * Útil para armazenar checksum de tokens
 */
export const hashData = (data: string): string => {
  return CryptoJS.SHA256(data).toString();
};

/**
 * Gera uma chave aleatória para uso adicional
 */
export const generateSecureKey = (): string => {
  return CryptoJS.lib.WordArray.random(16).toString();
};

/**
 * Sanitiza dados antes de armazenar
 */
export const sanitizeToken = (token: string): string => {
  // Remove espaços em branco e caracteres perigosos
  return token.trim().replace(/[^A-Za-z0-9._-]/g, '');
};
