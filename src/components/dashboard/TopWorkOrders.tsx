import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Clock, MapPin, AlertTriangle, User, ArrowRight, ChevronDown } from 'lucide-react';
import { MaintenanceRequest } from '@/types';

interface TopWorkOrdersProps {
  workOrders: MaintenanceRequest[];
  onViewAll: () => void;
  onViewWorkOrder: (id: string) => void;
}

const TopWorkOrders: React.FC<TopWorkOrdersProps> = ({
  workOrders,
  onViewAll,
  onViewWorkOrder
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'destructive';
      case 'in_progress': return 'default';
      case 'scheduled': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className="h-full overflow-hidden">
        <CollapsibleTrigger asChild>
          <CardHeader className="flex flex-row items-center justify-between pb-4 cursor-pointer hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent transition-all duration-300">
            <CardTitle className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
              Top Work Orders
            </CardTitle>
            <ChevronDown className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-3">
            {workOrders.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Clock className="h-12 w-12 mx-auto mb-4 opacity-30" />
                <p>No active work orders</p>
              </div>
            ) : (
              workOrders.map((order, index) => (
                <div
                  key={order.id}
                  onClick={() => onViewWorkOrder(order.id)}
                  className="border border-gray-200/50 dark:border-slate-700/50 rounded-xl p-4 hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm animate-slide-up"
                  style={{ animationDelay: `${index * 75}ms` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(order.priority)}`} />
                      <h4 className="font-medium text-sm text-gray-900 dark:text-gray-100">{order.title}</h4>
                    </div>
                    <Badge variant={getStatusColor(order.status)} className="text-xs">
                      {order.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span>Property ID: {order.propertyId}</span>
                      {order.unitNumber && <span>• Unit {order.unitNumber}</span>}
                    </div>
                    
                    {order.assignedVendor && (
                      <div className="flex items-center gap-2">
                        <User className="h-3 w-3" />
                        <span>Assigned to vendor</span>
                      </div>
                    )}
                    
                    {order.status === 'overdue' && (
                      <div className="flex items-center gap-2 text-red-500 dark:text-red-400">
                        <AlertTriangle className="h-3 w-3" />
                        <span>Overdue</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3" />
                      <span>Created {new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
            
            <div className="pt-4">
              <Button 
                variant="outline"
                className="w-full"
                size="sm" 
                onClick={onViewAll}
              >
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};

export default TopWorkOrders;
