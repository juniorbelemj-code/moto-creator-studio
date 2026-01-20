// Mock API: Accessories
import accessories from '../mocks/accessories.json';
import { Accessory } from '../data/mockData';

export const getAccessories = async (): Promise<Accessory[]> => {
  // Simula uma requisição GET para todos acessórios
  await new Promise(resolve => setTimeout(resolve, 200));
  return accessories as Accessory[];
};

export const getAccessoriesByModel = async (model: string): Promise<Accessory[]> => {
  // Simula uma requisição GET para /api/motorcycles/:id/accessories
  await new Promise(resolve => setTimeout(resolve, 200));
  return (accessories as Accessory[]).filter(a => a.compatibleModels.includes(model));
};
