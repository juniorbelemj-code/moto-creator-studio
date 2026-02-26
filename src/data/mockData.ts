// Mock data simulating API response

export interface Motorcycle {
  id: string;
  name: string;
  model: string;
  year: number;
  price: number;
  image: string;
  category: string;
  description: string;
}

export interface Accessory {
  id: string;
  name: string;
  category: AccessoryCategory;
  price: number;
  image: string;
  previewImage?: string;
  stock: Array<{ empresa: string; quantity: number }> | number;
  description: string;
  compatibleModels: string[];
  position: AccessoryPosition;
  variants?: AccessoryVariant[];
}

export interface AccessoryVariant {
  id: string;
  name: string;
  image: string;
  priceModifier: number;
}

export type AccessoryCategory = 
  | 'baus' 
  | 'protecao' 
  | 'eletronicos' 
  | 'suportes' 
  | 'iluminacao' 
  | 'connectedrive';

export type AccessoryPosition = 
  | 'top-left' 
  | 'top-center' 
  | 'top-right' 
  | 'middle-left' 
  | 'middle-right' 
  | 'bottom-left' 
  | 'bottom-center';

export const categoryLabels: Record<AccessoryCategory, string> = {
  baus: 'Baús & Malas',
  protecao: 'Proteção',
  eletronicos: 'Eletrônicos',
  suportes: 'Suportes',
  iluminacao: 'Iluminação',
  connectedrive: 'ConnectedRide'
};

export const categoryIcons: Record<AccessoryCategory, string> = {
  baus: '🧳',
  protecao: '🛡️',
  eletronicos: '📱',
  suportes: '🔧',
  iluminacao: '💡',
  connectedrive: '📡'
};

// Use as funções da API que leem dos JSONs (em vez do mock local)
import { getMotorcycles } from '@/api/motorcycles';
import { getAccessoriesByModel } from '@/api/accessories';

export const fetchMotorcycles = getMotorcycles;
export const fetchAccessories = getAccessoriesByModel;
