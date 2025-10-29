
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building } from 'lucide-react';
import { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
  onClick: (propertyId: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onClick }) => {
  const { id, name, address, type, units, status } = property;
  
  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow bg-black border-gray-700 text-white hover:border-gray-600"
      onClick={() => onClick(id)}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-white">{name}</CardTitle>
        <div className="p-2 rounded-full bg-gray-800">
          <Building className="h-4 w-4 text-white" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-sm text-gray-300 line-clamp-1">
            {address}
          </div>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span className="capitalize">{type}</span>
            <span>{units} Units</span>
          </div>
          <div className="flex items-center mt-1 text-xs">
            <div className={`status-indicator status-${status} mr-1`}></div>
            <span className="capitalize text-gray-300">{status}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
