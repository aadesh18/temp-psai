
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { dashboardVendors } from '@/data/dashboard-vendors';
import VendorCard from '@/components/vendors/VendorCard';
import VendorFilters from '@/components/vendors/VendorFilters';
import VendorEmptyState from '@/components/vendors/VendorEmptyState';

const Vendors: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  
  // Filter vendors based on search, category, and priority
  const filteredVendors = dashboardVendors.filter(vendor => {
    const matchesSearch = 
      vendor.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.contact.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || vendor.category === categoryFilter;
    
    const matchesPriority = priorityFilter === 'all' || 
      (priorityFilter === 'priority' && vendor.isPriority === true) || 
      (priorityFilter === 'regular' && vendor.isPriority === false);
    
    return matchesSearch && matchesCategory && matchesPriority;
  });

  const hasFilters = searchQuery.length > 0 || categoryFilter !== 'all' || priorityFilter !== 'all';
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Vendor Directory</h1>
          <p className="text-white/80">
            Manage your emergency response vendors
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={() => navigate('/vendor-tech')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl border border-blue-400/30"
          >
            Tech App
          </Button>
          <Button 
            onClick={() => navigate('/vendors/add')}
            className="bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-gray-900 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl border border-red-400/30"
          >
            Add Vendor
          </Button>
        </div>
      </div>
      
      <VendorFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />
      
      <div className="bg-gray-900/95 border-red-500/30 backdrop-blur-sm rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden">
        <div className="p-6 border-b border-red-500/30 bg-gray-800/60">
          <h2 className="font-bold text-white text-xl">Vendor Directory</h2>
        </div>
        
        {filteredVendors.length === 0 ? (
          <VendorEmptyState hasFilters={hasFilters} />
        ) : (
          <div className="divide-y divide-red-500/20">
            {filteredVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Vendors;
