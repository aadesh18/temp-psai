import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Wrench, Clock, AlertTriangle, CheckCircle, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MaintenanceRequest } from '@/types';

interface MaintenanceOverviewProps {
  requests: MaintenanceRequest[];
  onViewAll: () => void;
}

const MaintenanceOverview: React.FC<MaintenanceOverviewProps> = ({ 
  requests, 
  onViewAll 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const statusIcons = {
    scheduled: <Clock className="h-4 w-4 text-yellow-400" />,
    in_progress: <Wrench className="h-4 w-4 text-blue-400" />,
    completed: <CheckCircle className="h-4 w-4 text-green-400" />,
    cancelled: <AlertTriangle className="h-4 w-4 text-gray-400" />,
    overdue: <AlertTriangle className="h-4 w-4 text-red-400" />,
  };

  const priorityColors = {
    low: 'text-green-400',
    medium: 'text-yellow-400',
    high: 'text-orange-400',
    urgent: 'text-red-400',
  };

  const statusColors = {
    scheduled: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30',
    in_progress: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
    completed: 'text-green-400 bg-green-500/20 border-green-500/30',
    cancelled: 'text-gray-400 bg-gray-500/20 border-gray-500/30',
    overdue: 'text-red-400 bg-red-500/20 border-red-500/30',
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-gray-900">Maintenance Overview</CardTitle>
                <CardDescription className="text-gray-600">Recent maintenance requests</CardDescription>
              </div>
              <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {requests.length === 0 ? (
                <div className="py-6 text-center text-gray-500">
                  No recent maintenance requests
                </div>
              ) : (
                requests.map((request) => (
                  <div 
                    key={request.id}
                    className="flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-all border border-gray-200"
                  >
                    <div className="mt-1 p-2 bg-gray-100 rounded-lg">{statusIcons[request.status]}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <p className="font-semibold text-sm text-gray-900 line-clamp-1">{request.title}</p>
                        <span className={`text-xs font-medium px-2 py-1 rounded bg-gray-100 flex-shrink-0 ${priorityColors[request.priority]}`}>
                          {request.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-1 mt-1">
                        {request.description}
                      </p>
                      <div className="flex justify-between items-center mt-2 text-xs gap-2">
                        <span className={`capitalize px-2 py-1 rounded border ${statusColors[request.status]}`}>
                          {request.status.replace('_', ' ')}
                        </span>
                        <span className="text-gray-500 bg-gray-100 px-2 py-1 rounded flex-shrink-0">
                          {request.scheduledDate ? 
                            `Due: ${new Date(request.scheduledDate).toLocaleDateString()}` :
                            `Created: ${new Date(request.createdAt).toLocaleDateString()}`
                          }
                        </span>
                      </div>
                      {request.unitNumber && (
                        <div className="text-xs text-gray-600 mt-1 bg-gray-100 px-2 py-1 rounded inline-block">
                          Unit: {request.unitNumber}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="pt-4">
              <Button 
                variant="outline"
                className="w-full"
                size="sm" 
                onClick={onViewAll}
              >
                View All Maintenance
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};

export default MaintenanceOverview;
