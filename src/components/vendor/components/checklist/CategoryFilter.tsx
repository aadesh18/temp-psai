import React from 'react';
import { Button } from '@/components/ui/button';

interface CategoryFilterProps {
  activeCategory: string;
  progressStats: {
    total: number;
    byCategory: Record<string, { total: number; completed: number }>;
  };
  onCategoryChange: (category: string) => void;
  getCategoryColor: (category: string) => string;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  progressStats,
  onCategoryChange,
  getCategoryColor
}) => {
  const categories = ['safety', 'quality', 'documentation', 'cleanup'];

  return (
    <div className="flex gap-2 overflow-x-auto">
      <Button
        onClick={() => onCategoryChange('all')}
        size="sm"
        variant={activeCategory === 'all' ? 'default' : 'outline'}
        className={activeCategory === 'all' 
          ? 'bg-white/20 text-white' 
          : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
        }
      >
        All ({progressStats.total})
      </Button>
      {categories.map(category => (
        <Button
          key={category}
          onClick={() => onCategoryChange(category)}
          size="sm"
          variant={activeCategory === category ? 'default' : 'outline'}
          className={activeCategory === category 
            ? getCategoryColor(category) 
            : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
          }
        >
          {category} ({progressStats.byCategory[category]?.total || 0})
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;