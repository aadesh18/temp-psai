
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import PropertyDetail from '@/components/properties/PropertyDetail';
import { getPropertyById } from '@/data/mock-data';

const PropertyView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const property = getPropertyById(id || '');
  
  if (!property) {
    return (
      <div className="space-y-6">
        <Button 
          variant="ghost" 
          className="flex items-center gap-2 text-white hover:bg-white/10" 
          onClick={() => navigate('/properties')}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Properties</span>
        </Button>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-8 text-center">
          <h2 className="text-xl font-medium mb-2 text-white">Property Not Found</h2>
          <p className="text-white/80 mb-6">
            The property you're looking for doesn't exist or you don't have permission to view it.
          </p>
          <Button onClick={() => navigate('/properties')}>
            View All Properties
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <Button 
        variant="ghost" 
        className="flex items-center gap-2 text-white hover:bg-white/10" 
        onClick={() => navigate('/properties')}
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Properties</span>
      </Button>
      
      <PropertyDetail property={property} />
    </div>
  );
};

export default PropertyView;
