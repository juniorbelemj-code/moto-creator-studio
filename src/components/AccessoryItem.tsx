import { Accessory } from '@/data/mockData';
import { Check, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccessoryItemProps {
  accessory: Accessory;
  isSelected: boolean;
  onToggle: () => void;
}

export const AccessoryItem = ({ accessory, isSelected, onToggle }: AccessoryItemProps) => {
  const isLowStock = accessory.stock <= 5;
  const isOutOfStock = accessory.stock === 0;

  return (
    <button
      onClick={onToggle}
      disabled={isOutOfStock}
      className={cn(
        "group relative flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200",
        "hover:shadow-accessory focus:outline-none focus:ring-2 focus:ring-primary/50",
        isSelected 
          ? "border-primary bg-primary/5" 
          : "border-border bg-card hover:border-primary/30",
        isOutOfStock && "opacity-50 cursor-not-allowed"
      )}
    >
      {/* Selection indicator */}
      <div className={cn(
        "absolute top-2 right-2 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
        isSelected 
          ? "bg-primary border-primary" 
          : "border-muted-foreground/30 bg-background"
      )}>
        {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
      </div>

      {/* Accessory Image */}
      <div className="w-16 h-16 rounded-lg bg-muted/50 flex items-center justify-center overflow-hidden mb-2">
        <img 
          src={accessory.image} 
          alt={accessory.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* Name */}
      <p className="text-xs font-medium text-foreground text-center line-clamp-2 mb-1">
        {accessory.name}
      </p>

      {/* Price */}
      <p className="text-xs font-semibold text-primary">
        R$ {accessory.price.toLocaleString('pt-BR')}
      </p>

      {/* Stock indicator */}
      <div className={cn(
        "mt-2 flex items-center gap-1 text-[10px]",
        isLowStock ? "text-orange-500" : "text-muted-foreground"
      )}>
        {isLowStock && <AlertTriangle className="h-3 w-3" />}
        <span>{accessory.stock} em estoque</span>
      </div>
    </button>
  );
};
