import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, MapPin, BarChart3 } from 'lucide-react';
import AIVendorDispatch from '../maintenance/vendor-ecosystem/AIVendorDispatch';
import VendorEcosystemMap from '../maintenance/vendor-ecosystem/VendorEcosystemMap';
import PredictiveVendorAnalytics from '../maintenance/vendor-ecosystem/PredictiveVendorAnalytics';

interface VendorDashboardTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

const VendorDashboardTabs: React.FC<VendorDashboardTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardContent className="p-0">
        <Tabs value={activeTab} onValueChange={onTabChange}>
          <div className="border-b border-red-500/30 px-6 pt-6">
            <TabsList className="grid w-full grid-cols-3 bg-gray-800/50">
              <TabsTrigger 
                value="dispatch" 
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
              >
                <Brain className="h-4 w-4 mr-2" />
                AI Dispatch
              </TabsTrigger>
              <TabsTrigger 
                value="map" 
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Live Map
              </TabsTrigger>
              <TabsTrigger 
                value="analytics" 
                className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Predictive Analytics
              </TabsTrigger>
            </TabsList>
          </div>
          
          <div className="p-6">
            <TabsContent value="dispatch" className="mt-0">
              <AIVendorDispatch />
            </TabsContent>
            
            <TabsContent value="map" className="mt-0">
              <VendorEcosystemMap />
            </TabsContent>
            
            <TabsContent value="analytics" className="mt-0">
              <PredictiveVendorAnalytics />
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default VendorDashboardTabs;