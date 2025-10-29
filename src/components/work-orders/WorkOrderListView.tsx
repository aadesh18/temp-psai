
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, User, Clock, DollarSign, Calendar, Hash } from 'lucide-react';
import { MaintenanceRequest } from '@/types';

interface WorkOrderListViewProps {
  orders: MaintenanceRequest[];
}

const WorkOrderListView = ({ orders }: WorkOrderListViewProps) => {
  const navigate = useNavigate();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500 text-foreground';
      case 'high': return 'bg-orange-500 text-foreground';
      case 'medium': return 'bg-yellow-500 text-black';
      case 'low': return 'bg-green-500 text-foreground';
      default: return 'bg-gray-500 text-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-600 text-foreground';
      case 'in_progress': return 'bg-blue-600 text-foreground';
      case 'scheduled': return 'bg-yellow-600 text-foreground';
      case 'pending': return 'bg-gray-600 text-foreground';
      default: return 'bg-gray-600 text-foreground';
    }
  };

  const formatStatus = (status: string) => {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="space-y-4">
      {orders.length === 0 ? (
        <Card className="bg-card text-foreground border-gray-600">
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">No work orders found matching your criteria</p>
          </CardContent>
        </Card>
      ) : (
        orders.map((order) => (
          <Card 
            key={order.id} 
            className="bg-card text-foreground border-gray-600 hover:bg-gray-750 cursor-pointer transition-colors"
            onClick={() => navigate(`/work-orders/${order.id}`)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  {order.workOrderNumber && (
                    <div className="flex items-center gap-1 mb-1">
                      <Hash className="h-4 w-4 text-blue-400" />
                      <span className="text-sm font-mono text-blue-400 font-medium">
                        {order.workOrderNumber}
                      </span>
                    </div>
                  )}
                  <h3 className="font-semibold text-lg text-foreground mb-1">{order.title}</h3>
                  <p className="text-gray-300 text-sm mb-2">{order.description}</p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Badge className={`${getPriorityColor(order.priority)} text-xs`}>
                    {order.priority}
                  </Badge>
                  <Badge className={`${getStatusColor(order.status)} text-xs`}>
                    {formatStatus(order.status)}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Property {order.propertyId}</span>
                  {order.unitNumber && <span>• Unit {order.unitNumber}</span>}
                </div>
                
                {order.assignedVendor && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>Vendor assigned</span>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                
                {order.estimatedCost && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-green-400 font-medium">${order.estimatedCost}</span>
                  </div>
                )}
              </div>
              
              <div className="flex justify-end mt-3 gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-gray-600 text-foreground hover:bg-muted"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/work-orders/${order.id}`);
                  }}
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};

export default WorkOrderListView;
