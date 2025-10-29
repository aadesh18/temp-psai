
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Property, PropertyStatus } from '@/types';
import PropertyCard from '@/components/properties/PropertyCard';
import BulkUploadModal from '@/components/properties/BulkUploadModal';
import { properties } from '@/data/mock-data';
import { Building, Plus, Upload } from 'lucide-react';

const Properties: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const statusFilter = searchParams.get('status') as PropertyStatus | null;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<string>('all');
  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  
  // Filter properties based on search, status, and type
  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         property.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = !statusFilter || property.status === statusFilter;
    
    const matchesType = propertyTypeFilter === 'all' || property.type === propertyTypeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleBulkUploadComplete = () => {
    setRefreshKey(prev => prev + 1);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Properties</h1>
          <p className="text-white/80">
            Manage and monitor your properties
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            onClick={() => setBulkUploadOpen(true)}
            variant="outline"
            className="flex items-center gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Upload className="h-4 w-4" />
            <span>Bulk Upload</span>
          </Button>
          <Button 
            onClick={() => navigate('/properties/add')}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Property</span>
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1 md:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="sm:col-span-1 md:col-span-2">
            <Input
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
          </div>
          <div className="sm:col-span-1 md:col-span-1">
            <Select 
              value={propertyTypeFilter} 
              onValueChange={setPropertyTypeFilter}
            >
              <SelectTrigger className="bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="residential">Residential</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
                <SelectItem value="industrial">Industrial</SelectItem>
                <SelectItem value="mixed">Mixed Use</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {filteredProperties.length === 0 ? (
          <div className="col-span-1 md:col-span-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-8 text-center">
            <Building className="h-12 w-12 mx-auto mb-4 text-white/60" />
            <h2 className="text-xl font-medium mb-2 text-white">No properties found</h2>
            <p className="text-white/80 mb-6">
              {searchQuery || statusFilter || propertyTypeFilter !== 'all'
                ? "Try adjusting your filters or search query"
                : "Add your first property to get started"}
            </p>
            <div className="flex justify-center gap-2">
              <Button onClick={() => setBulkUploadOpen(true)} variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Bulk Upload
              </Button>
              <Button onClick={() => navigate('/properties/add')}>
                Add Property
              </Button>
            </div>
          </div>
        ) : (
          filteredProperties.map(property => (
            <PropertyCard
              key={`${property.id}-${refreshKey}`}
              property={property}
              onClick={(id) => navigate(`/properties/${id}`)}
            />
          ))
        )}
      </div>

      <BulkUploadModal
        open={bulkUploadOpen}
        onOpenChange={setBulkUploadOpen}
        onUploadComplete={handleBulkUploadComplete}
      />
    </div>
  );
};

export default Properties;
