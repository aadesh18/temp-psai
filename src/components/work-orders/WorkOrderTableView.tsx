
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { ArrowUpDown, Hash } from 'lucide-react';
import { MaintenanceRequest } from '@/types';

interface WorkOrderTableViewProps {
  orders: MaintenanceRequest[];
}

type SortField = 'workOrderNumber' | 'title' | 'priority' | 'status' | 'createdAt' | 'estimatedCost';
type SortDirection = 'asc' | 'desc';

const WorkOrderTableView = ({ orders }: WorkOrderTableViewProps) => {
  const navigate = useNavigate();
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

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

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    if (sortField === 'createdAt') {
      aValue = new Date(aValue).getTime();
      bValue = new Date(bValue).getTime();
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const SortableHeader = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <TableHead 
      className="cursor-pointer hover:bg-muted text-foreground"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center gap-2">
        {children}
        <ArrowUpDown className="h-4 w-4" />
      </div>
    </TableHead>
  );

  return (
    <div className="bg-card rounded-lg border border-gray-600">
      <Table>
        <TableHeader>
          <TableRow className="border-gray-600">
            <SortableHeader field="workOrderNumber">WO #</SortableHeader>
            <SortableHeader field="title">Title</SortableHeader>
            <SortableHeader field="priority">Priority</SortableHeader>
            <SortableHeader field="status">Status</SortableHeader>
            <TableHead className="text-foreground">Property</TableHead>
            <TableHead className="text-foreground">Vendor</TableHead>
            <SortableHeader field="createdAt">Created</SortableHeader>
            <SortableHeader field="estimatedCost">Cost</SortableHeader>
            <TableHead className="text-foreground">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedOrders.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                No work orders found matching your criteria
              </TableCell>
            </TableRow>
          ) : (
            sortedOrders.map((order) => (
              <TableRow 
                key={order.id} 
                className="border-gray-600 hover:bg-muted cursor-pointer"
                onClick={() => navigate(`/work-orders/${order.id}`)}
              >
                <TableCell className="text-foreground">
                  {order.workOrderNumber ? (
                    <div className="flex items-center gap-1">
                      <Hash className="h-3 w-3 text-blue-400" />
                      <span className="font-mono text-blue-400 text-sm">
                        {order.workOrderNumber}
                      </span>
                    </div>
                  ) : (
                    <span className="text-gray-500">-</span>
                  )}
                </TableCell>
                <TableCell className="text-foreground">
                  <div>
                    <div className="font-medium">{order.title}</div>
                    <div className="text-sm text-muted-foreground truncate max-w-xs">
                      {order.description}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`${getPriorityColor(order.priority)} text-xs`}>
                    {order.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={`${getStatusColor(order.status)} text-xs`}>
                    {formatStatus(order.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-300">
                  Property {order.propertyId}
                  {order.unitNumber && <div className="text-sm">Unit {order.unitNumber}</div>}
                </TableCell>
                <TableCell className="text-gray-300">
                  {order.assignedVendor ? 'Assigned' : 'Unassigned'}
                </TableCell>
                <TableCell className="text-gray-300">
                  {new Date(order.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-gray-300">
                  {order.estimatedCost ? (
                    <span className="text-green-400">${order.estimatedCost}</span>
                  ) : (
                    '-'
                  )}
                </TableCell>
                <TableCell>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-600 text-foreground hover:bg-muted"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/work-orders/${order.id}`);
                    }}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default WorkOrderTableView;
