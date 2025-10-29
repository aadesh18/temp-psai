
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity } from 'lucide-react';

interface OperationalStatusCardProps {
  activeWorkOrders: number;
  totalWorkOrders: number;
  pendingRequests: number;
  totalRequests: number;
  availableTeam: number;
  totalTeam: number;
  activeVendors: number;
  totalVendors: number;
}

const OperationalStatusCard: React.FC<OperationalStatusCardProps> = ({
  activeWorkOrders,
  totalWorkOrders,
  pendingRequests,
  totalRequests,
  availableTeam,
  totalTeam,
  activeVendors,
  totalVendors
}) => {
  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Activity className="h-5 w-5 text-red-500" />
          Operational Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Active Work Orders</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold">{activeWorkOrders}</span>
              <span className="text-gray-500">/ {totalWorkOrders}</span>
              <Progress value={(activeWorkOrders / Math.max(totalWorkOrders, 1)) * 100} className="w-16" />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Pending Tenant Requests</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold">{pendingRequests}</span>
              <span className="text-gray-500">/ {totalRequests}</span>
              <Progress value={(pendingRequests / Math.max(totalRequests, 1)) * 100} className="w-16" />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Available Team Members</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold">{availableTeam}</span>
              <span className="text-gray-500">/ {totalTeam}</span>
              <Progress value={(availableTeam / Math.max(totalTeam, 1)) * 100} className="w-16" />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Active Vendors</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold">{activeVendors}</span>
              <span className="text-gray-500">/ {totalVendors}</span>
              <Progress value={(activeVendors / Math.max(totalVendors, 1)) * 100} className="w-16" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OperationalStatusCard;
