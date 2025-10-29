
import React from 'react';
import { Home, Calendar, TrendingUp, FileText, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Property } from '@/types';

interface PropertySidebarProps {
  property: Property;
}

const PropertySidebar: React.FC<PropertySidebarProps> = ({ property }) => {
  return (
    <div className="xl:col-span-1 space-y-6">
      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-6 text-white flex items-center gap-2">
          <Home className="h-5 w-5" />
          Property Info
        </h2>
        <div className="space-y-4">
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-sm text-white/60 mb-1">Property Type</p>
            <p className="capitalize text-white font-medium">{property.type}</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-sm text-white/60 mb-1">Total Units</p>
            <p className="text-white font-medium">{property.units}</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-sm text-white/60 mb-1">Last Updated</p>
            <div className="flex items-center gap-2 text-white font-medium">
              <Calendar className="h-4 w-4" />
              <span>{new Date(property.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
        <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Quick Actions
        </h3>
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10 transition-all duration-200">
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button className="w-full justify-start bg-gradient-to-r from-shield-red to-red-600 hover:from-shield-red/90 hover:to-red-600/90 transition-all duration-200">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Create Alert
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertySidebar;
