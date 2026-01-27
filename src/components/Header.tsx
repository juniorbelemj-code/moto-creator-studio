import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { UserMenu } from './UserMenu';

export const Header = () => {
  const location = useLocation();
  const isCustomizePage = location.pathname.includes('/customize');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          {isCustomizePage && (
            <Link 
              to="/" 
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Voltar</span>
            </Link>
          )}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full gradient-bmw flex items-center justify-center">
                <span className="text-white font-bold text-sm">BMW</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-semibold text-foreground leading-tight"></p>
                <p className="text-xs text-muted-foreground">Acessórios</p>
              </div>
            </div>
          </Link>
        </div>
        
        <nav className="flex items-center gap-6">
          <span className="text-sm text-muted-foreground hidden md:block">
            Configurador de Acessórios
          </span>
          <UserMenu />
        </nav>
      </div>
    </header>
  );
};
