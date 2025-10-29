
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TabComponentProps } from './types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getVendorsByPropertyId } from '@/data/mock-data';

const VendorsTab: React.FC<TabComponentProps> = ({ property }) => {
  const navigate = useNavigate();
  const vendors = getVendorsByPropertyId(property.id);

  const handleAddVendor = () => {
    navigate('/vendors/add');
  };

  const handleAddFirstVendor = () => {
    navigate('/vendors/add');
  };

  const handleVendorClick = (vendorId: string) => {
    navigate(`/vendors/${vendorId}`);
  };

  return (
    <div className="bg-gradient-to-br from-red-900 to-black border border-red-500/30 rounded-lg">
      <div className="p-4 flex justify-between items-center border-b border-red-500/30">
        <h3 className="font-medium text-white">Vendor Directory</h3>
        <Button 
          size="sm" 
          className="bg-red-600 hover:bg-red-700 text-white"
          onClick={handleAddVendor}
        >
          Add Vendor
        </Button>
      </div>
      
      {vendors.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-white/80 mb-4">No vendors found</p>
          <Button 
            variant="outline" 
            className="border-red-500/50 text-white hover:bg-red-800/30"
            onClick={handleAddFirstVendor}
          >
            Add First Vendor
          </Button>
        </div>
      ) : (
        <div className="divide-y divide-red-500/30">
          {vendors.map(vendor => (
            <div 
              key={vendor.id} 
              className="p-4 hover:bg-red-800/20 cursor-pointer transition-colors"
              onClick={() => handleVendorClick(vendor.id)}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-white">{vendor.company}</h4>
                <div className="flex items-center space-x-2">
                  {vendor.isPriority && (
                    <Badge variant="secondary" className="bg-red-600 text-white border-red-600">
                      Priority
                    </Badge>
                  )}
                  <Badge variant="outline" className="capitalize border-red-500/50 text-white">
                    {vendor.category}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-white/70 mt-1">
                Contact: {vendor.contact.name}, {vendor.contact.phone}
              </p>
              <div className="flex space-x-2 mt-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-red-500/50 text-white hover:bg-red-800/30"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.location.href = `tel:${vendor.contact.phone}`;
                  }}
                >
                  Call
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-red-500/50 text-white hover:bg-red-800/30"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.location.href = `mailto:${vendor.contact.email}`;
                  }}
                >
                  Email
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VendorsTab;
