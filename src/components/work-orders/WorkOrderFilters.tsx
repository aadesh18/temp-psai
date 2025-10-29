
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar } from 'lucide-react';
import FiltersModal from './FiltersModal';
import { WorkOrderFilters } from '@/types/workOrders';

interface WorkOrderFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedPriority: string;
  setSelectedPriority: (priority: string) => void;
  filters: WorkOrderFilters;
  onFiltersChange: (filters: WorkOrderFilters) => void;
  onClearFilters: () => void;
}

const WorkOrderFiltersComponent = ({
  searchTerm,
  setSearchTerm,
  selectedPriority,
  setSelectedPriority,
  filters,
  onFiltersChange,
  onClearFilters
}: WorkOrderFiltersProps) => {
  return (
    <Card className="bg-black text-foreground border-white/20">
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search work orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-card border-gray-600 text-foreground placeholder-gray-400"
            />
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm bg-card border-gray-600 text-foreground"
            >
              <option value="all">All Priorities</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            
            <FiltersModal
              filters={filters}
              onFiltersChange={onFiltersChange}
              onClearFilters={onClearFilters}
            />
            
            <Button variant="outline" size="sm" className="bg-black border-red-600 text-foreground hover:bg-red-600 hover:text-foreground">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkOrderFiltersComponent;
