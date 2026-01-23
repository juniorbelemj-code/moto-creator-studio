import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { MotorcycleCard } from '@/components/MotorcycleCard';
import { fetchMotorcycles, Motorcycle } from '@/data/mockData';
import { Loader2 } from 'lucide-react';

const Index = () => {
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMotorcycles = async () => {
      const data = await fetchMotorcycles();
      setMotorcycles(data);
      setIsLoading(false);
    };
    loadMotorcycles();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="container px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Configurador de Acessórios
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Configure <span className="text-bmw-blue">a BMW</span> que você quer, com os acessórios certos, já no financiamento.{' '}
              {/* <span className="text-bmw-blue">BMW Motorrad</span> */}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
             Motocicleta + acessórios originais BMW com visualização em tempo real 
             e impacto direto na parcela mensal. 
             
            </p>
          </div>
        </div>
      </section>

      {/* Motorcycles Grid */}
      <section className="py-12 md:py-16">
        <div className="container px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Veja como sua BMW pode ficar completa antes de assinar o financiamento</h2>
              <p className="text-muted-foreground mt-1">
                Escolha um modelo e visualize acessórios originais BMW integrados ao financiamento.
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {motorcycles.map((motorcycle) => (
                <MotorcycleCard key={motorcycle.id} motorcycle={motorcycle} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl gradient-bmw flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Compatibilidade BMW garantida</h3>
              <p className="text-sm text-muted-foreground">
                Todos os acessórios são verificados para sua moto específica
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl gradient-bmw flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Visualização real dos acessórios</h3>
              <p className="text-sm text-muted-foreground">
                Veja como cada acessório fica na sua moto instantaneamente
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl gradient-bmw flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📦</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Valores integrados ao financiamento </h3>
              <p className="text-sm text-muted-foreground">
                Monte item por item ou selecione o pacote full com um clique
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full gradient-bmw flex items-center justify-center">
                <span className="text-white font-bold text-xs">BMW</span>
              </div>
              <span className="text-sm text-muted-foreground">
                BMW Acessórios © 2026
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Criado por <a href="https://juniorbelem.com" className="underline">juniorbelem</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
