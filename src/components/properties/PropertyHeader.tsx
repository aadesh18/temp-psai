
import React from 'react';
import { Building, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Property } from '@/types';

interface PropertyHeaderProps {
  property: Property;
}

const PropertyHeader: React.FC<PropertyHeaderProps> = ({ property }) => {
  const statusColors = {
    ready: 'bg-status-ready text-white',
    warning: 'bg-status-warning text-white',
    danger: 'bg-status-danger text-white',
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-sm rounded-2xl border border-white/20 p-8">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>
      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 rounded-xl">
                <Building className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">{property.name}</h1>
                <div className="flex items-center gap-2 text-white/80 mt-1">
                  <MapPin className="h-4 w-4" />
                  <span>{property.address}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge className={`${statusColors[property.status]} px-4 py-2 text-sm font-medium`} variant="outline">
              {property.status.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyHeader;
