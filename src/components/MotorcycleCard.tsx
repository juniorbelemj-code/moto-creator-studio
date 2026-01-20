import { Link } from 'react-router-dom';
import { Motorcycle } from '@/data/mockData';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import motorcycleF850gs from '@/assets/motorcycle-f850gs.png';
import motorcycleR1300gs from '@/assets/motorcycle-r1300gs.png';

const motorcycleImages: Record<string, string> = {
  'f850gs-adventure': motorcycleF850gs,
  'r1300gs': motorcycleR1300gs,
  's1000rr': motorcycleF850gs,
  'r1250rt': motorcycleR1300gs,
};

interface MotorcycleCardProps {
  motorcycle: Motorcycle;
}

export const MotorcycleCard = ({ motorcycle }: MotorcycleCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageUrl = motorcycleImages[motorcycle.id] || motorcycleF850gs;

  return (
    <Link to={`/customize/${motorcycle.id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-primary/20 hover:-translate-y-1">
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
            {motorcycle.category}
          </span>
        </div>
        
        {/* Image Container */}
        <div className="relative aspect-[4/3] bg-gradient-to-b from-muted/10 to-muted/30 p-4 flex items-center justify-center overflow-hidden">
          {/* Loading skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl opacity-20 animate-pulse">🏍️</div>
            </div>
          )}
          <img 
            src={imageUrl}
            alt={motorcycle.name}
            className={`max-w-full max-h-full w-auto h-auto object-contain transition-all duration-500 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
        </div>
        
        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                {motorcycle.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {motorcycle.description}
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{motorcycle.year}</span>
            <span className="font-semibold text-foreground">
              R$ {motorcycle.price.toLocaleString('pt-BR')}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};
