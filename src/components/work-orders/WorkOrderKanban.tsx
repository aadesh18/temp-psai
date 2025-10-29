
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useWorkOrders } from '@/hooks/useWorkOrders';
import ViewToggle, { ViewType } from './ViewToggle';
import WorkOrderListView from './WorkOrderListView';
import WorkOrderTableView from './WorkOrderTableView';
import WorkOrderFiltersComponent from './WorkOrderFilters';
import WorkOrderStats from './WorkOrderStats';
import WorkOrderKanbanView from './WorkOrderKanbanView';
import { MaintenanceStatus } from '@/types';
import { WorkOrderFilters } from '@/types/workOrders';

const WorkOrderKanban = () => {
  const navigate = useNavigate();
  const { maintenanceRequests, loading, updateWorkOrderStatus, applyFilters } = useWorkOrders();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [filteredOrders, setFilteredOrders] = useState(maintenanceRequests);
  const [draggedOrder, setDraggedOrder] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('kanban');
  const [filters, setFilters] = useState<WorkOrderFilters>({
    statuses: [],
    dateFrom: null,
    dateTo: null,
    propertyId: '',
    unitNumber: '',
    minCost: '',
    maxCost: ''
  });

  // Apply filters whenever dependencies change
  useEffect(() => {
    const filtered = applyFilters(maintenanceRequests, searchTerm, selectedPriority, filters);
    setFilteredOrders(filtered);
  }, [maintenanceRequests, searchTerm, selectedPriority, filters, applyFilters]);

  const handleFiltersChange = (newFilters: WorkOrderFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      statuses: [],
      dateFrom: null,
      dateTo: null,
      propertyId: '',
      unitNumber: '',
      minCost: '',
      maxCost: ''
    });
    setSearchTerm('');
    setSelectedPriority('all');
  };

  const handleDragStart = (orderId: string) => {
    setDraggedOrder(orderId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetStatuses: string[]) => {
    e.preventDefault();
    if (!draggedOrder) return;

    const newStatus = targetStatuses[0] as MaintenanceStatus;
    await updateWorkOrderStatus(draggedOrder, newStatus);
    setDraggedOrder(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-foreground">Loading work orders...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Work Orders</h1>
          <p className="text-muted-foreground">Manage and track all maintenance work orders</p>
        </div>
        <div className="flex items-center gap-3">
          <ViewToggle currentView={currentView} onViewChange={setCurrentView} />
          <Button onClick={() => navigate('/work-orders/new')} variant="default">
            <Plus className="h-4 w-4 mr-2" />
            New Work Order
          </Button>
        </div>
      </div>

      <WorkOrderFiltersComponent
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedPriority={selectedPriority}
        setSelectedPriority={setSelectedPriority}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClearFilters={handleClearFilters}
      />

      {currentView === 'kanban' && (
        <WorkOrderKanbanView
          orders={filteredOrders}
          draggedOrder={draggedOrder}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        />
      )}
      {currentView === 'list' && <WorkOrderListView orders={filteredOrders} />}
      {currentView === 'table' && <WorkOrderTableView orders={filteredOrders} />}

      <WorkOrderStats orders={filteredOrders} />
    </div>
  );
};

export default WorkOrderKanban;
