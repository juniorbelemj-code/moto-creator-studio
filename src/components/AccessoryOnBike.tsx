import { Accessory, AccessoryPosition } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface AccessoryOnBikeProps {
  accessory: Accessory;
  isSelected: boolean;
  onToggle: () => void;
}

const positionClasses: Record<AccessoryPosition, string> = {
  'top-left': 'top-2 left-2 md:top-4 md:left-4',
  'top-center': 'top-2 left-1/2 -translate-x-1/2 md:top-4',
  'top-right': 'top-2 right-2 md:top-4 md:right-4',
  'middle-left': 'top-1/3 left-2 md:left-4',
  'middle-right': 'top-1/3 right-2 md:right-4',
  'bottom-left': 'bottom-16 left-2 md:bottom-20 md:left-4',
  'bottom-center': 'bottom-16 left-1/2 -translate-x-1/2 md:bottom-20',
};

export const AccessoryOnBike = ({ accessory, isSelected, onToggle }: AccessoryOnBikeProps) => {
  return (
    <div 
      className={cn(
        "absolute z-10",
        positionClasses[accessory.position]
      )}
    >
      <button
        onClick={onToggle}
        className={cn(
          "group relative flex flex-col items-center transition-all duration-200",
          "hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-xl"
        )}
      >
        {/* Accessory card */}
        <div className={cn(
          "relative flex flex-col items-center p-1.5 md:p-2 rounded-xl border-2 bg-background/95 backdrop-blur-sm transition-all",
          isSelected 
            ? "border-primary shadow-accessory" 
            : "border-border/60 hover:border-primary/50 shadow-sm"
        )}>
          {/* Checkbox */}
          <div className={cn(
            "absolute -top-1.5 -right-1.5 md:-top-2 md:-right-2 w-4 h-4 md:w-5 md:h-5 rounded border-2 flex items-center justify-center transition-all",
            isSelected 
              ? "bg-primary border-primary" 
              : "border-muted-foreground/40 bg-background"
          )}>
            {isSelected && <Check className="w-2.5 h-2.5 md:w-3 md:h-3 text-primary-foreground" />}
          </div>

          {/* Image */}
          <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg bg-muted/30 flex items-center justify-center overflow-hidden">
            <img 
              src={accessory.image} 
              alt={accessory.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop';
              }}
            />
          </div>

          {/* Name */}
          <p className="hidden md:block text-[9px] font-medium text-foreground text-center mt-1 max-w-[70px] leading-tight line-clamp-2">
            {accessory.name}
          </p>
        </div>
      </button>
    </div>
  );
};
