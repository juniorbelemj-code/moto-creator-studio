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
  stock: number;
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

// Simulated API fetch functions
export const fetchMotorcycles = async (): Promise<Motorcycle[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return [
    {
      id: 'f850gs-adventure',
      name: 'F 850 GS Adventure',
      model: 'F 850 GS Adventure',
      year: 2024,
      price: 89900,
      image: 'f850gs',
      category: 'Adventure',
      description: 'A moto adventure perfeita para longas viagens'
    },
    {
      id: 'r1300gs',
      name: 'R 1300 GS',
      model: 'R 1300 GS',
      year: 2024,
      price: 139900,
      image: 'r1300gs',
      category: 'Adventure',
      description: 'O ícone adventure reinventado'
    },
    {
      id: 's1000rr',
      name: 'S 1000 RR',
      model: 'S 1000 RR',
      year: 2024,
      price: 159900,
      image: 's1000rr',
      category: 'Sport',
      description: 'Performance máxima em cada curva'
    },
    {
      id: 'r1250rt',
      name: 'R 1250 RT',
      model: 'R 1250 RT',
      year: 2024,
      price: 149900,
      image: 'r1250rt',
      category: 'Touring',
      description: 'Conforto supremo para grandes viagens'
    }
  ];
};

export const fetchAccessories = async (motorcycleId: string): Promise<Accessory[]> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const allAccessories: Accessory[] = [
    {
      id: 'top-case-adventure',
      name: 'Top Case Adventure',
      category: 'baus',
      price: 2890,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      stock: 15,
      description: 'Top case de 45L com sistema de abertura rápida',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 'r1250rt'],
      position: 'bottom-center',
      variants: [
        { id: 'tc-black', name: 'Preto', image: '', priceModifier: 0 },
        { id: 'tc-silver', name: 'Prata', image: '', priceModifier: 150 }
      ]
    },
    {
      id: 'side-cases',
      name: 'Malas Laterais',
      category: 'baus',
      price: 4590,
      image: 'https://images.unsplash.com/photo-1558618047-f4a9c0ff7f4e?w=200&h=200&fit=crop',
      stock: 8,
      description: 'Par de malas laterais de 35L cada',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 'r1250rt'],
      position: 'middle-left',
      variants: [
        { id: 'sc-black', name: 'Preto', image: '', priceModifier: 0 },
        { id: 'sc-silver', name: 'Alumínio', image: '', priceModifier: 890 }
      ]
    },
    {
      id: 'tank-bag',
      name: 'Bolsa de Tanque',
      category: 'baus',
      price: 890,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      stock: 22,
      description: 'Bolsa magnética expansível de 15L',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 's1000rr', 'r1250rt'],
      position: 'top-center'
    },
    {
      id: 'engine-guard',
      name: 'Protetor de Motor',
      category: 'protecao',
      price: 1490,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      stock: 12,
      description: 'Proteção em alumínio para o motor',
      compatibleModels: ['f850gs-adventure', 'r1300gs'],
      position: 'bottom-left'
    },
    {
      id: 'hand-guards',
      name: 'Protetores de Mão',
      category: 'protecao',
      price: 590,
      image: 'https://images.unsplash.com/photo-1558618047-f4a9c0ff7f4e?w=200&h=200&fit=crop',
      stock: 30,
      description: 'Proteção para as mãos contra vento e detritos',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 'r1250rt'],
      position: 'middle-right'
    },
    {
      id: 'navigator',
      name: 'BMW Navigator 7',
      category: 'eletronicos',
      price: 4990,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      stock: 5,
      description: 'GPS dedicado para motocicletas BMW',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 's1000rr', 'r1250rt'],
      position: 'top-right'
    },
    {
      id: 'usb-charger',
      name: 'Carregador USB Duplo',
      category: 'eletronicos',
      price: 290,
      image: 'https://images.unsplash.com/photo-1558618047-f4a9c0ff7f4e?w=200&h=200&fit=crop',
      stock: 45,
      description: 'Duas portas USB para carregar dispositivos',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 's1000rr', 'r1250rt'],
      position: 'top-left'
    },
    {
      id: 'led-fog-lights',
      name: 'Faróis de Neblina LED',
      category: 'iluminacao',
      price: 1890,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      stock: 18,
      description: 'Par de faróis auxiliares LED de alta potência',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 'r1250rt'],
      position: 'middle-left'
    },
    {
      id: 'connectedride-cradle',
      name: 'ConnectedRide Cradle',
      category: 'connectedrive',
      price: 790,
      image: 'https://images.unsplash.com/photo-1558618047-f4a9c0ff7f4e?w=200&h=200&fit=crop',
      stock: 25,
      description: 'Suporte com carregamento wireless para smartphone',
      compatibleModels: ['f850gs-adventure', 'r1300gs', 's1000rr', 'r1250rt'],
      position: 'top-left'
    }
  ];
  
  return allAccessories.filter(acc => acc.compatibleModels.includes(motorcycleId));
};
