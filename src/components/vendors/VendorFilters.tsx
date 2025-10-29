
import React from 'react';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface VendorFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  priorityFilter: string;
  setPriorityFilter: (priority: string) => void;
}

const VendorFilters: React.FC<VendorFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  priorityFilter,
  setPriorityFilter
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="sm:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <Input
            placeholder="Search vendors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800/60 border-red-500/30 text-white placeholder:text-gray-400 focus:border-red-400/50"
          />
        </div>
        <div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="bg-gray-800/60 border-red-500/30 text-white focus:border-red-400/50">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-red-500/30">
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="restoration">Restoration</SelectItem>
              <SelectItem value="hvac">HVAC</SelectItem>
              <SelectItem value="fire">Fire Safety</SelectItem>
              <SelectItem value="plumbing">Plumbing</SelectItem>
              <SelectItem value="electrical">Electrical</SelectItem>
              <SelectItem value="security">Security</SelectItem>
              <SelectItem value="fire_watch">Fire Watch</SelectItem>
              <SelectItem value="tree_service">Tree Service</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="bg-gray-800/60 border-red-500/30 text-white focus:border-red-400/50">
              <SelectValue placeholder="Filter by priority" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-red-500/30">
              <SelectItem value="all">All Vendors</SelectItem>
              <SelectItem value="priority">Priority Only</SelectItem>
              <SelectItem value="regular">Regular Vendors</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default VendorFilters;
