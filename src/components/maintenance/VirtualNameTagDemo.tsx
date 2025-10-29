
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Smartphone } from 'lucide-react';
import VirtualNameTag from './VirtualNameTag';
import VirtualNameTagHeader from './virtual-name-tag/VirtualNameTagHeader';
import SecurityFeaturesOverview from './virtual-name-tag/SecurityFeaturesOverview';
import DemoControls from './virtual-name-tag/DemoControls';
import TechnicalSpecifications from './virtual-name-tag/TechnicalSpecifications';

const VirtualNameTagDemo = () => {
  const [selectedView, setSelectedView] = useState('technician');

  return (
    <div className="space-y-6">
      <VirtualNameTagHeader />
      
      <SecurityFeaturesOverview />

      {/* Interactive Demo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DemoControls 
          selectedView={selectedView}
          onViewChange={setSelectedView}
        />

        {/* Live Demo */}
        <Card className="bg-gray-800 text-white border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              {selectedView === 'technician' ? 'Technician Device' : 'Tenant Device'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-gray-600 rounded-lg p-4 bg-gray-700 min-h-96 flex items-center justify-center">
              <VirtualNameTag mode={selectedView as 'technician' | 'tenant'} />
            </div>
          </CardContent>
        </Card>
      </div>

      <TechnicalSpecifications />
    </div>
  );
};

export default VirtualNameTagDemo;
