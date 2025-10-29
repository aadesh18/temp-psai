
import React from 'react';
import { Property } from '@/types';
import PropertyHeader from './PropertyHeader';
import PropertySidebar from './PropertySidebar';
import PropertyTabs from './PropertyTabs';

interface PropertyDetailProps {
  property: Property;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property }) => {
  return (
    <div className="space-y-8">
      <PropertyHeader property={property} />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <PropertySidebar property={property} />
        <PropertyTabs property={property} />
      </div>
    </div>
  );
};

export default PropertyDetail;
