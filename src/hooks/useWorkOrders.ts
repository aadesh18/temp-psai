
import { useState, useEffect } from 'react';
import { MaintenanceRequest, MaintenanceStatus } from '@/types';
import { WorkOrderFilters } from '@/types/workOrders';
import { useToast } from '@/hooks/use-toast';
import { fetchWorkOrders, updateWorkOrderStatus } from '@/services/workOrderService';
import { applyWorkOrderFilters } from '@/utils/workOrderFilters';

export const useWorkOrders = () => {
  const { toast } = useToast();
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const loadWorkOrders = async () => {
    try {
      setLoading(true);
      const data = await fetchWorkOrders();
      setMaintenanceRequests(data);
    } catch (error) {
      console.error('Error fetching work orders:', error);
      toast({
        title: "Error",
        description: "Failed to fetch work orders",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId: string, newStatus: MaintenanceStatus) => {
    try {
      await updateWorkOrderStatus(orderId, newStatus);
      
      // Update local state
      setMaintenanceRequests(prev => 
        prev.map(order => 
          order.id === orderId 
            ? { ...order, status: newStatus }
            : order
        )
      );

      toast({
        title: "Success",
        description: "Work order status updated successfully"
      });
      return true;
    } catch (error) {
      console.error('Error updating work order:', error);
      toast({
        title: "Error",
        description: "Failed to update work order status",
        variant: "destructive"
      });
      return false;
    }
  };

  const applyFilters = (
    orders: MaintenanceRequest[],
    searchTerm: string,
    selectedPriority: string,
    filters: WorkOrderFilters
  ): MaintenanceRequest[] => {
    return applyWorkOrderFilters(orders, searchTerm, selectedPriority, filters);
  };

  useEffect(() => {
    loadWorkOrders();
  }, []);

  return {
    maintenanceRequests,
    loading,
    fetchWorkOrders: loadWorkOrders,
    updateWorkOrderStatus: updateStatus,
    applyFilters
  };
};
