import React from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface NavigationSearchProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const NavigationSearch: React.FC<NavigationSearchProps> = ({ 
  searchQuery, 
  onSearchChange 
}) => {
  return (
    <div className="mt-3 relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input
        placeholder="Search settings..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="pl-9 bg-gray-800 border-gray-600 text-white placeholder-gray-400 h-9"
      />
    </div>
  );
};

export default NavigationSearch;