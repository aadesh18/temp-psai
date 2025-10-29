
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MaintenanceRequest } from '@/types';

interface WorkOrderStatsProps {
  orders: MaintenanceRequest[];
}

const WorkOrderStats = ({ orders }: WorkOrderStatsProps) => {
  const getOrdersByStatus = (statuses: string[]) => {
    return orders.filter(order => statuses.includes(order.status));
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="bg-black text-foreground border-white/20">
        <CardContent className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-400">{getOrdersByStatus(['pending', 'submitted']).length}</div>
          <div className="text-xs text-muted-foreground">Pending</div>
        </CardContent>
      </Card>
      
      <Card className="bg-black text-foreground border-white/20">
        <CardContent className="p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400">{getOrdersByStatus(['in_progress']).length}</div>
          <div className="text-xs text-muted-foreground">In Progress</div>
        </CardContent>
      </Card>
      
      <Card className="bg-black text-foreground border-white/20">
        <CardContent className="p-4 text-center">
          <div className="text-2xl font-bold text-red-400">{getOrdersByStatus(['overdue']).length}</div>
          <div className="text-xs text-muted-foreground">Overdue</div>
        </CardContent>
      </Card>
      
      <Card className="bg-black text-foreground border-white/20">
        <CardContent className="p-4 text-center">
          <div className="text-2xl font-bold text-green-400">{getOrdersByStatus(['completed']).length}</div>
          <div className="text-xs text-muted-foreground">Completed</div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WorkOrderStats;
