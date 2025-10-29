import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Download, 
  Trash2, 
  FileText, 
  Share2, 
  CheckSquare,
  Square,
  Filter,
  Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { JobPhoto } from '@/types/photo';
import { toast } from 'sonner';

interface PhotoBulkActionsProps {
  photos: JobPhoto[];
  selectedPhotos: Set<string>;
  onSelectionChange: (selected: Set<string>) => void;
  onBulkDelete: (photoIds: string[]) => Promise<void>;
  onBulkExport: (photos: JobPhoto[]) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (category: string) => void;
}

const PhotoBulkActions: React.FC<PhotoBulkActionsProps> = ({
  photos,
  selectedPhotos,
  onSelectionChange,
  onBulkDelete,
  onBulkExport,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSelectAll = () => {
    if (selectedPhotos.size === photos.length) {
      onSelectionChange(new Set());
    } else {
      onSelectionChange(new Set(photos.map(p => p.id)));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedPhotos.size === 0) return;
    
    setIsDeleting(true);
    try {
      await onBulkDelete(Array.from(selectedPhotos));
      onSelectionChange(new Set());
      toast.success(`${selectedPhotos.size} photos deleted`);
    } catch (error) {
      toast.error('Failed to delete photos');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleBulkExport = () => {
    const photosToExport = photos.filter(p => selectedPhotos.has(p.id));
    onBulkExport(photosToExport);
  };

  const allSelected = photos.length > 0 && selectedPhotos.size === photos.length;
  const someSelected = selectedPhotos.size > 0 && selectedPhotos.size < photos.length;

  return (
    <div className="space-y-3 mb-4">
      {/* Search and Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
          <Input
            placeholder="Search photos by description..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50"
          />
        </div>
        <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
          <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="before">Before</SelectItem>
            <SelectItem value="during">During</SelectItem>
            <SelectItem value="after">After</SelectItem>
            <SelectItem value="safety">Safety</SelectItem>
            <SelectItem value="quality">Quality</SelectItem>
            <SelectItem value="documentation">Documentation</SelectItem>
            <SelectItem value="cleanup">Cleanup</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bulk Actions */}
      {photos.length > 0 && (
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
          <div className="flex items-center gap-3">
            <Button
              onClick={handleSelectAll}
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 text-white hover:bg-white/20"
            >
              {allSelected ? (
                <CheckSquare className="h-4 w-4" />
              ) : someSelected ? (
                <Square className="h-4 w-4 opacity-50" />
              ) : (
                <Square className="h-4 w-4" />
              )}
            </Button>
            <span className="text-white text-sm">
              {selectedPhotos.size > 0 
                ? `${selectedPhotos.size} selected`
                : `${photos.length} photos`
              }
            </span>
          </div>

          {selectedPhotos.size > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-blue-500/20 text-blue-200">
                {selectedPhotos.size} selected
              </Badge>
              
              <Button
                onClick={handleBulkExport}
                size="sm"
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              
              <Button
                onClick={() => {
                  const photosToShare = photos.filter(p => selectedPhotos.has(p.id));
                  toast.success(`Sharing ${photosToShare.length} photos`);
                }}
                size="sm"
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              
              <Button
                onClick={handleBulkDelete}
                disabled={isDeleting}
                size="sm"
                variant="outline"
                className="bg-red-500/20 border-red-500/30 text-red-200 hover:bg-red-500/30"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {isDeleting ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PhotoBulkActions;