
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { WorkOrderFilters } from '@/types/workOrders';

interface FiltersModalProps {
  filters: WorkOrderFilters;
  onFiltersChange: (filters: WorkOrderFilters) => void;
  onClearFilters: () => void;
}

const FiltersModal = ({ filters, onFiltersChange, onClearFilters }: FiltersModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<WorkOrderFilters>(filters);

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'submitted', label: 'Submitted' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'overdue', label: 'Overdue' }
  ];

  const handleStatusChange = (status: string, checked: boolean) => {
    const newStatuses = checked 
      ? [...localFilters.statuses, status]
      : localFilters.statuses.filter(s => s !== status);
    
    setLocalFilters({ ...localFilters, statuses: newStatuses });
  };

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
    setIsOpen(false);
  };

  const handleClearAll = () => {
    const emptyFilters: WorkOrderFilters = {
      statuses: [],
      dateFrom: null,
      dateTo: null,
      propertyId: '',
      unitNumber: '',
      minCost: '',
      maxCost: ''
    };
    setLocalFilters(emptyFilters);
    onClearFilters();
    setIsOpen(false);
  };

  const hasActiveFilters = filters.statuses.length > 0 || 
                          filters.dateFrom || 
                          filters.dateTo || 
                          filters.propertyId || 
                          filters.unitNumber || 
                          filters.minCost || 
                          filters.maxCost;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className={`bg-black border-red-600 text-foreground hover:bg-red-600 hover:text-foreground ${
            hasActiveFilters ? 'border-red-400 bg-red-900/20' : ''
          }`}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {hasActiveFilters && (
            <span className="ml-1 bg-red-600 text-foreground rounded-full px-1.5 py-0.5 text-xs">
              •
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-background text-foreground border-gray-700 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-foreground">Filter Work Orders</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Status Filters */}
          <div>
            <Label className="text-foreground mb-3 block">Status</Label>
            <div className="grid grid-cols-2 gap-3">
              {statusOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.value}
                    checked={localFilters.statuses.includes(option.value)}
                    onCheckedChange={(checked) => 
                      handleStatusChange(option.value, checked as boolean)
                    }
                    className="border-gray-600"
                  />
                  <Label 
                    htmlFor={option.value} 
                    className="text-foreground text-sm font-normal"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-foreground mb-2 block">Date From</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="w-full bg-card border-gray-600 text-foreground hover:bg-muted"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {localFilters.dateFrom ? format(localFilters.dateFrom, 'PPP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-card border-gray-600">
                  <Calendar
                    mode="single"
                    selected={localFilters.dateFrom || undefined}
                    onSelect={(date) => setLocalFilters({ ...localFilters, dateFrom: date || null })}
                    className="text-foreground"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label className="text-foreground mb-2 block">Date To</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="w-full bg-card border-gray-600 text-foreground hover:bg-muted"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {localFilters.dateTo ? format(localFilters.dateTo, 'PPP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-card border-gray-600">
                  <Calendar
                    mode="single"
                    selected={localFilters.dateTo || undefined}
                    onSelect={(date) => setLocalFilters({ ...localFilters, dateTo: date || null })}
                    className="text-foreground"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Property and Unit */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="propertyId" className="text-foreground mb-2 block">Property ID</Label>
              <Input
                id="propertyId"
                value={localFilters.propertyId}
                onChange={(e) => setLocalFilters({ ...localFilters, propertyId: e.target.value })}
                className="bg-card border-gray-600 text-foreground"
                placeholder="Enter property ID"
              />
            </div>
            <div>
              <Label htmlFor="unitNumber" className="text-foreground mb-2 block">Unit Number</Label>
              <Input
                id="unitNumber"
                value={localFilters.unitNumber}
                onChange={(e) => setLocalFilters({ ...localFilters, unitNumber: e.target.value })}
                className="bg-card border-gray-600 text-foreground"
                placeholder="Enter unit number"
              />
            </div>
          </div>

          {/* Cost Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minCost" className="text-foreground mb-2 block">Min Cost ($)</Label>
              <Input
                id="minCost"
                type="number"
                value={localFilters.minCost}
                onChange={(e) => setLocalFilters({ ...localFilters, minCost: e.target.value })}
                className="bg-card border-gray-600 text-foreground"
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="maxCost" className="text-foreground mb-2 block">Max Cost ($)</Label>
              <Input
                id="maxCost"
                type="number"
                value={localFilters.maxCost}
                onChange={(e) => setLocalFilters({ ...localFilters, maxCost: e.target.value })}
                className="bg-card border-gray-600 text-foreground"
                placeholder="10000"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-6">
          <Button 
            variant="outline" 
            onClick={handleClearAll}
            className="bg-card border-gray-600 text-foreground hover:bg-muted"
          >
            Clear All
          </Button>
          <div className="space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              className="bg-card border-gray-600 text-foreground hover:bg-muted"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleApplyFilters}
              className="bg-red-600 hover:bg-red-700 text-foreground"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FiltersModal;
