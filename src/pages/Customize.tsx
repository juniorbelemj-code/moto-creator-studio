import { useEffect, useState, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { AccessoryItem } from '@/components/AccessoryItem';
import { AccessoryOnBike } from '@/components/AccessoryOnBike';
import { CategoryFilter } from '@/components/CategoryFilter';
import { SelectedAccessoriesSummary } from '@/components/SelectedAccessoriesSummary';
import { 
  fetchAccessories, 
  fetchMotorcycles, 
  Accessory, 
  Motorcycle,
  AccessoryCategory 
} from '@/data/mockData';
import { Loader2 } from 'lucide-react';

// As imagens agora vêm da propriedade image (url) do JSON da moto

const Customize = () => {
  const { motorcycleId } = useParams<{ motorcycleId: string }>();
  const [motorcycle, setMotorcycle] = useState<Motorcycle | null>(null);
  const [accessories, setAccessories] = useState<Accessory[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<AccessoryCategory | 'all'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!motorcycleId) return;
      
      setIsLoading(true);
      const [motorcycles, accessoriesData] = await Promise.all([
        fetchMotorcycles(),
        fetchAccessories(motorcycleId)
      ]);
      
      const foundMotorcycle = motorcycles.find(m => m.id === motorcycleId);
      if (!foundMotorcycle) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }
      
      setMotorcycle(foundMotorcycle);
      setAccessories(accessoriesData);
      setIsLoading(false);
    };
    
    loadData();
  }, [motorcycleId]);

  const toggleAccessory = (id: string) => {
    setSelectedIds(prev => {
      const accessory = accessories.find(a => a.id === id);
      if (!accessory) return prev;
      // Remove qualquer outro acessório dessa categoria
      const next = new Set(prev);
      // exclui todos os ids da mesma categoria
      accessories.forEach(a => {
        if (a.category === accessory.category) {
          next.delete(a.id);
        }
      });
      // Adiciona ou remove
      if (!prev.has(id)) {
        next.add(id);
      }
      return next;
    });
  };

  const selectFullPackage = () => {
    if (selectedIds.size === accessories.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(accessories.map(a => a.id)));
    }
  };

  const categories = useMemo(() => {
    const cats = new Set(accessories.map(a => a.category));
    return Array.from(cats) as AccessoryCategory[];
  }, [accessories]);

  const filteredAccessories = useMemo(() => {
    if (selectedCategory === 'all') return accessories;
    return accessories.filter(a => a.category === selectedCategory);
  }, [accessories, selectedCategory]);

  const selectedAccessories = useMemo(() => {
    return accessories.filter(a => selectedIds.has(a.id));
  }, [accessories, selectedIds]);

  const isFullPackage = selectedIds.size === accessories.length && accessories.length > 0;

  const motorcycleImageUrl = motorcycle?.image && motorcycle?.image.startsWith('http')
    ? motorcycle.image
    : undefined;

  if (notFound) {
    return <Navigate to="/" replace />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-40">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Motorcycle Title */}
      <div className="border-b border-border bg-muted/30">
        <div className="container px-4 md:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-bmw flex items-center justify-center">
              <span className="text-lg">🏍️</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">{motorcycle?.name}</h1>
              <p className="text-sm text-muted-foreground">Personalize com acessórios originais</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Content - Motorcycle with accessories */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            {/* Category Filter */}
            <div className="mb-6">
              <CategoryFilter 
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>

            {/* Motorcycle Visualization */}
            <div className="relative bg-gradient-to-b from-muted/10 via-background to-muted/30 rounded-3xl border border-border overflow-hidden mb-6">
              <div className="relative min-h-[400px] md:min-h-[500px] p-4 md:p-6">
                {/* Central Motorcycle Image - lower z-index */}
                <div className="absolute inset-0 flex items-center justify-center z-0">
                  <div className="relative">
                    <img
                      src={motorcycleImageUrl}
                      alt={motorcycle?.name}
                      className="motorcycle-main-img object-contain drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* Accessories positioned around the bike - higher z-index */}
                {accessories.map((accessory) => (
                  <AccessoryOnBike
                    key={accessory.id}
                    accessory={accessory}
                    isSelected={selectedIds.has(accessory.id)}
                    onToggle={() => toggleAccessory(accessory.id)}
                  />
                ))}
              </div>

              {/* Full Package CTA */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
                <button
                  onClick={selectFullPackage}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg ${
                    isFullPackage 
                      ? 'gradient-bmw text-primary-foreground' 
                      : 'bg-background/95 backdrop-blur-sm text-primary border border-primary/30 hover:bg-primary/5'
                  }`}
                >
                  {isFullPackage ? '✓ ' : ''}Pacote Full Todos os Acessórios
                </button>
              </div>
            </div>

            {/* Accessories Grid */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Acessórios Disponíveis
                <span className="text-sm font-normal text-muted-foreground ml-2">
                  ({filteredAccessories.length} itens)
                </span>
              </h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {filteredAccessories.map((accessory) => (
                  <AccessoryItem
                    key={accessory.id}
                    accessory={accessory}
                    isSelected={selectedIds.has(accessory.id)}
                    onToggle={() => toggleAccessory(accessory.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Summary */}
          <div className="lg:col-span-4 order-1 lg:order-2">
            <div className="lg:sticky lg:top-20">
              <SelectedAccessoriesSummary
                accessories={selectedAccessories}
                onRemove={(id) => toggleAccessory(id)}
                onSelectFullPackage={selectFullPackage}
                isFullPackage={isFullPackage}
                totalAccessoriesCount={accessories.length}
                motorcyclePrice={motorcycle?.price || 0}
                motorcycleName={motorcycle?.name}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customize;
