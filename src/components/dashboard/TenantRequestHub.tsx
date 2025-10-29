
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Clock, AlertTriangle, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TenantRequest {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: string;
  createdAt: string;
  tenantName?: string;
  propertyId?: string;
  category?: string;
}

interface TenantRequestHubProps {
  requests: TenantRequest[];
  pendingCount: number;
  onViewAll: () => void;
}

const TenantRequestHub: React.FC<TenantRequestHubProps> = ({ 
  requests, 
  pendingCount, 
  onViewAll 
}) => {
  const priorityColors = {
    low: 'text-green-400',
    medium: 'text-yellow-400',
    high: 'text-orange-400',
    urgent: 'text-red-400',
  };

  const priorityBgColors = {
    low: 'bg-green-500/20 border-green-500/30',
    medium: 'bg-yellow-500/20 border-yellow-500/30',
    high: 'bg-orange-500/20 border-orange-500/30',
    urgent: 'bg-red-500/20 border-red-500/30',
  };

  const categoryIcons = {
    maintenance: <Wrench className="h-4 w-4" />,
    plumbing: <Wrench className="h-4 w-4" />,
    electrical: <Wrench className="h-4 w-4" />,
    hvac: <Wrench className="h-4 w-4" />,
    general: <Wrench className="h-4 w-4" />,
  };

  return (
    <Card id="tenant-requests-hub">
      <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
        <CardTitle className="flex items-center justify-between text-lg font-semibold text-gray-900">
          Tenant Requests
          {pendingCount > 0 && (
            <span className="bg-orange-50 text-orange-600 rounded-full px-3 py-1 text-sm font-medium border border-orange-200">
              {pendingCount}
            </span>
          )}
        </CardTitle>
        <CardDescription className="text-gray-600">Pending maintenance and service requests</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          {requests.length === 0 ? (
            <div className="py-6 text-center text-gray-500">
              No pending tenant requests
            </div>
          ) : (
            requests.map((request) => (
              <div 
                key={request.id}
                className="flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-all border border-gray-200"
              >
                <div className="mt-1 p-2 bg-gray-100 rounded-lg">
                  {categoryIcons[request.category as keyof typeof categoryIcons] || <Wrench className="h-4 w-4 text-gray-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-semibold text-sm text-gray-900">{request.title}</p>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                    {request.description}
                  </p>
                  <div className="flex items-center mt-2 text-xs text-gray-500">
                    <User className="h-3 w-3 mr-1" />
                    <span className="mr-3">{request.tenantName || 'Tenant'}</span>
                    <Clock className="h-3 w-3 mr-1" />
                    <span>Status: {request.status}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        <div className="mt-4">
          <Button 
            variant="outline"
            className="w-full"
            size="sm" 
            onClick={onViewAll}
          >
            View All Tenant Requests
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TenantRequestHub;
