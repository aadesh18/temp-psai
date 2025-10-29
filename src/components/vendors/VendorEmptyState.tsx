
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users } from 'lucide-react';

interface VendorEmptyStateProps {
  hasFilters: boolean;
}

const VendorEmptyState: React.FC<VendorEmptyStateProps> = ({ hasFilters }) => {
  const navigate = useNavigate();

  return (
    <div className="p-8 text-center">
      <Users className="h-16 w-16 mx-auto mb-4 text-red-400" />
      <h2 className="text-xl font-bold mb-2 text-white">No vendors found</h2>
      <p className="text-gray-300 mb-6">
        {hasFilters
          ? "Try adjusting your filters or search query"
          : "Add your first vendor to get started"}
      </p>
      <Button 
        onClick={() => navigate('/vendors/add')}
        className="bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-gray-900 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl border border-red-400/30"
      >
        Add Vendor
      </Button>
    </div>
  );
};

export default VendorEmptyState;
