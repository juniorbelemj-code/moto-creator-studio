import { AccessoryCategory, categoryLabels, categoryIcons } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  categories: AccessoryCategory[];
  selectedCategory: AccessoryCategory | 'all';
  onCategoryChange: (category: AccessoryCategory | 'all') => void;
}

export const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange('all')}
        className={cn(
          "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all",
          selectedCategory === 'all'
            ? "bg-primary text-primary-foreground shadow-md"
            : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
        )}
      >
        <span>📦</span>
        <span>Todos</span>
      </button>
      
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all",
            selectedCategory === category
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          )}
        >
          <span>{categoryIcons[category]}</span>
          <span className="hidden sm:inline">{categoryLabels[category]}</span>
        </button>
      ))}
    </div>
  );
};
