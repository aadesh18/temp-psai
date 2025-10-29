
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Filter, Clock, AlertTriangle, Users, Wrench } from 'lucide-react';

interface SmartFiltersProps {
  selected: string;
  onSelect: (filter: string) => void;
}

const SmartFilters = ({ selected, onSelect }: SmartFiltersProps) => {
  const filters = [
    { id: 'all', label: 'All Messages', icon: Filter, count: 24 },
    { id: 'unread', label: 'Unread', icon: Clock, count: 8 },
    { id: 'urgent', label: 'Urgent', icon: AlertTriangle, count: 3 },
    { id: 'tenants', label: 'Tenants', icon: Users, count: 12 },
    { id: 'vendors', label: 'Vendors', icon: Wrench, count: 6 }
  ];

  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const isSelected = selected === filter.id;
        
        return (
          <Button
            key={filter.id}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => onSelect(filter.id)}
            className={`flex items-center space-x-2 ${
              isSelected 
                ? 'bg-red-600 hover:bg-red-700 text-white shadow-3d-red' 
                : 'bg-gray-800 hover:bg-gray-700 text-gray-200 border-gray-600'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{filter.label}</span>
            {filter.count > 0 && (
              <Badge 
                variant="secondary" 
                className={`ml-1 ${isSelected ? 'bg-red-500 text-white' : 'bg-gray-700 text-gray-200'}`}
              >
                {filter.count}
              </Badge>
            )}
          </Button>
        );
      })}
    </div>
  );
};

export default SmartFilters;
