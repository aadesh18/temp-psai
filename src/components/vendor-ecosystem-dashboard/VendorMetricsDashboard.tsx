import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Clock, DollarSign, TrendingUp } from 'lucide-react';
import InSITE22Logo from '@/components/ui/insite22-logo';
import { VendorEcosystemMetrics } from '@/types/vendor-ecosystem-dashboard';

interface VendorMetricsDashboardProps {
  metrics: VendorEcosystemMetrics;
}

const VendorMetricsDashboard: React.FC<VendorMetricsDashboardProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="bg-green-500/10 border-green-500/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300 text-sm font-medium">Available Vendors</p>
              <p className="text-2xl font-bold text-green-400">{metrics.availableVendors}</p>
            </div>
            <Users className="h-8 w-8 text-green-400" />
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-blue-500/10 border-blue-500/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-300 text-sm font-medium">Avg Response Time</p>
              <p className="text-2xl font-bold text-blue-400">8.2 min</p>
            </div>
            <Clock className="h-8 w-8 text-blue-400" />
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-yellow-500/10 border-yellow-500/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-300 text-sm font-medium">Cost Savings</p>
              <p className="text-2xl font-bold text-yellow-400">${metrics.estimatedSavings}.4k</p>
            </div>
            <DollarSign className="h-8 w-8 text-yellow-400" />
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-purple-500/10 border-purple-500/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 mb-1">
              <InSITE22Logo size="sm" />
              <p className="text-purple-300 text-sm font-medium">Avg Score</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-400">{metrics.avgInSITE22Score}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-400" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorMetricsDashboard;