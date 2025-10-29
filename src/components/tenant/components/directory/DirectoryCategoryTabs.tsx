import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Building2, Dumbbell, Store, Wrench } from 'lucide-react';
import { DirectoryContact } from '@/data/directory-contacts';

type Category = DirectoryContact['category'] | 'all';

interface DirectoryCategoryTabsProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const DirectoryCategoryTabs: React.FC<DirectoryCategoryTabsProps> = ({ activeCategory, onCategoryChange }) => {
  const categories: Array<{ id: Category; label: string; icon: React.ReactNode }> = [
    { id: 'all', label: 'All', icon: null },
    { id: 'emergency', label: 'Emergency', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'property', label: 'Property', icon: <Building2 className="w-4 h-4" /> },
    { id: 'amenity', label: 'Amenities', icon: <Dumbbell className="w-4 h-4" /> },
    { id: 'service', label: 'Services', icon: <Store className="w-4 h-4" /> },
    { id: 'vendor', label: 'Vendors', icon: <Wrench className="w-4 h-4" /> },
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={activeCategory === category.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onCategoryChange(category.id)}
          className={`flex-shrink-0 gap-2 ${
            activeCategory === category.id
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
              : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
          }`}
        >
          {category.icon}
          {category.label}
        </Button>
      ))}
    </div>
  );
};

export default DirectoryCategoryTabs;
