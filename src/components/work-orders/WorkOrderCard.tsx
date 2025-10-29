
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, User, Clock, Hash } from 'lucide-react';
import { MaintenanceRequest } from '@/types';

interface WorkOrderCardProps {
  order: MaintenanceRequest;
  onDragStart?: () => void;
}

const WorkOrderCard = ({ order, onDragStart }: WorkOrderCardProps) => {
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

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent navigation when dragging
    if (e.detail === 0) return; // This was a drag end, not a click
    navigate(`/work-orders/${order.id}`);
  };

  return (
    <Card 
      className="mb-3 cursor-pointer hover:shadow-md transition-all duration-200 border-l-4 border-l-blue-500 select-none bg-card text-foreground border-gray-600"
      draggable
      onDragStart={(e) => {
        onDragStart?.();
        e.dataTransfer.effectAllowed = 'move';
      }}
      onClick={handleCardClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            {order.workOrderNumber && (
              <div className="flex items-center gap-1 mb-1">
                <Hash className="h-3 w-3 text-blue-400" />
                <span className="text-xs font-mono text-blue-400 font-medium">
                  {order.workOrderNumber}
                </span>
              </div>
            )}
            <h4 className="font-medium text-sm line-clamp-2 text-foreground">{order.title}</h4>
          </div>
          <Badge className={`text-xs ${getPriorityColor(order.priority)}`}>
            {order.priority}
          </Badge>
        </div>
        
        <p className="text-xs text-gray-300 mb-3 line-clamp-2">
          {order.description}
        </p>
        
        <div className="space-y-1 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>Property {order.propertyId}</span>
            {order.unitNumber && <span>• Unit {order.unitNumber}</span>}
          </div>
          
          {order.assignedVendor && (
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>Vendor assigned</span>
            </div>
          )}
          
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>
          
          {order.estimatedCost && (
            <div className="flex items-center gap-1">
              <span className="text-green-400 font-medium">${order.estimatedCost}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkOrderCard;
