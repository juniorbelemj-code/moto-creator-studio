// Mock API: Motorcycles
import motorcycles from '../mocks/motorcycles.json';
import { Motorcycle } from '../data/mockData';

export const getMotorcycles = async (): Promise<Motorcycle[]> => {
  // Simula um GET para /api/motorcycles
  await new Promise(resolve => setTimeout(resolve, 200));
  return motorcycles as Motorcycle[];
};

export const getMotorcycleById = async (id: string): Promise<Motorcycle | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return (motorcycles as Motorcycle[]).find(m => m.id === id);
};
