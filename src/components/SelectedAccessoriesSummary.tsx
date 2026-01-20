import { Accessory } from '@/data/mockData';
import { X, Package } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SelectedAccessoriesSummaryProps {
  accessories: Accessory[];
  onRemove: (id: string) => void;
  onSelectFullPackage: () => void;
  isFullPackage: boolean;
  totalAccessoriesCount: number;
  motorcyclePrice: number;
  motorcycleName?: string;
}


export const SelectedAccessoriesSummary = ({ 
  accessories, 
  onRemove, 
  onSelectFullPackage,
  isFullPackage,
  totalAccessoriesCount,
  motorcyclePrice,
  motorcycleName
}: SelectedAccessoriesSummaryProps) => {
  const accessoriesTotal = accessories.reduce((sum, acc) => sum + acc.price, 0);
  const total = motorcyclePrice + accessoriesTotal;

  return (
    <div className="bg-card border border-border rounded-2xl p-4 md:p-6 shadow-card">
      {/* Full Package Button */}
      <button
        onClick={onSelectFullPackage}
        className={cn(
          "w-full mb-4 py-3 px-4 rounded-xl border-2 flex items-center justify-center gap-2 transition-all font-medium",
          isFullPackage
            ? "gradient-bmw text-primary-foreground border-primary"
            : "border-primary/30 text-primary hover:bg-primary/5 hover:border-primary"
        )}
      >
        <Package className="h-5 w-5" />
        <span>Pacote Full - Todos os Acessórios</span>
      </button>

      {/* Selected accessories */}
      <div className="space-y-3">
        <div className="flex flex-col gap-1 mb-2">
          <span className="text-xs text-muted-foreground">Moto selecionada</span>
          <span className="font-medium text-foreground">
            {motorcycleName ? motorcycleName : 'Moto'} — R$ {motorcyclePrice.toLocaleString('pt-BR')}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-foreground">
            Selecionados ({accessories.length}/{totalAccessoriesCount})
          </h3>
        </div>

        {accessories.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            Nenhum acessório selecionado
          </p>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {accessories.map((accessory) => (
              <div 
                key={accessory.id}
                className="flex items-center gap-3 p-2 rounded-lg bg-muted/50 group"
              >
                <img 
                  src={accessory.image} 
                  alt={accessory.name}
                  className="w-10 h-10 rounded-md object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=40&h=40&fit=crop';
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {accessory.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    R$ {accessory.price.toLocaleString('pt-BR')}
                  </p>
                </div>
                <button
                  onClick={() => onRemove(accessory.id)}
                  className="p-1 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Total */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-col gap-1 ">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total acessórios</span>
            <span className="text-base text-foreground">
              R$ {accessoriesTotal.toLocaleString('pt-BR')}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-foreground">Total final</span>
            <span className="text-xl font-bold text-primary">
              R$ {total.toLocaleString('pt-BR')}
            </span>
          </div>
        </div>
        <button className="w-full mt-4 py-3 gradient-bmw text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity">
          Finalizar Configuração
        </button>
      </div>
    </div>
  );
};
