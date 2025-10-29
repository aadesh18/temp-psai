
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { MaintenanceRequest } from '@/types';
import WorkOrderCard from './WorkOrderCard';

interface WorkOrderKanbanViewProps {
  orders: MaintenanceRequest[];
  draggedOrder: string | null;
  onDragStart: (orderId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, targetStatuses: string[]) => void;
}

const WorkOrderKanbanView = ({
  orders,
  draggedOrder,
  onDragStart,
  onDragOver,
  onDrop
}: WorkOrderKanbanViewProps) => {
  const columns = [
    { id: 'pending', title: 'Pending', status: ['pending', 'submitted'], color: 'bg-black text-foreground' },
    { id: 'scheduled', title: 'Scheduled', status: ['scheduled'], color: 'bg-black text-foreground' },
    { id: 'in_progress', title: 'In Progress', status: ['in_progress'], color: 'bg-black text-foreground' },
    { id: 'completed', title: 'Completed', status: ['completed'], color: 'bg-black text-foreground' }
  ];

  const getOrdersByStatus = (statuses: string[]) => {
    return orders.filter(order => statuses.includes(order.status));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[600px]">
      {columns.map((column) => {
        const columnOrders = getOrdersByStatus(column.status);
        return (
          <div 
            key={column.id} 
            className={`rounded-lg p-4 ${column.color} transition-all duration-200 border border-white/20`}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, column.status)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm text-foreground">
                {column.title}
              </h3>
              <Badge variant="secondary" className="text-xs bg-gray-700 text-foreground">
                {columnOrders.length}
              </Badge>
            </div>
            
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {columnOrders.map((order) => (
                <WorkOrderCard 
                  key={order.id} 
                  order={order} 
                  onDragStart={() => onDragStart(order.id)}
                />
              ))}
              
              {columnOrders.length === 0 && (
                <div className="text-center py-8 border-2 border-dashed border-gray-600 rounded-lg transition-colors text-muted-foreground">
                  <div className="text-xs">
                    {draggedOrder ? 'Drop here' : 'No work orders'}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WorkOrderKanbanView;
