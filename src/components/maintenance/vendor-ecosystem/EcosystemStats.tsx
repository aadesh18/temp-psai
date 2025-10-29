
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Activity, CheckCircle2, Clock } from 'lucide-react';
import { VendorLocation } from './types';

interface EcosystemStatsProps {
  vendors: VendorLocation[];
}

const EcosystemStats: React.FC<EcosystemStatsProps> = ({ vendors }) => {
  return (
    <Card className="lg:col-span-3 bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white">Ecosystem Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/30">
            <CheckCircle2 className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-400">{vendors.filter(v => v.status === 'available').length}</div>
            <div className="text-sm text-gray-300">Available Now</div>
          </div>
          <div className="text-center p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
            <Activity className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-400">{vendors.reduce((sum, v) => sum + (v.currentJobs || 0), 0)}</div>
            <div className="text-sm text-gray-300">Active Jobs</div>
          </div>
          <div className="text-center p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30">
            <Clock className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-yellow-400">12</div>
            <div className="text-sm text-gray-300">Avg Response (min)</div>
          </div>
          <div className="text-center p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
            <Users className="h-8 w-8 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-400">{Math.round(vendors.reduce((sum, v) => sum + v.inSITE22Score, 0) / vendors.length)}</div>
            <div className="text-sm text-gray-300">Avg InSITE22</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EcosystemStats;
