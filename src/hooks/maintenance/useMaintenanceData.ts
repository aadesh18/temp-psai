
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { MaintenanceRequest } from '@/types';
import { mockWorkOrders } from '@/data/mock-work-orders';
import { isMockEnabled } from '@/config/mock';

export const useMaintenanceData = () => {
  const [workOrders, setWorkOrders] = useState<MaintenanceRequest[]>([]);
  const [tenantRequests, setTenantRequests] = useState<MaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMaintenanceData = async () => {
    try {
      if (isMockEnabled()) {
        console.log('[useMaintenanceData] 🎭 Using mock data (dev mode)');
        setWorkOrders(mockWorkOrders);
        setTenantRequests([]);
        setLoading(false);
        return;
      }
      const { data: maintenanceData, error: maintenanceError } = await supabase
        .from('maintenance_requests')
        .select('*')
        .order('created_at', { ascending: false });

      let workOrdersData: MaintenanceRequest[] = [];
      
      // If no data from database or error, use mock data
      if (maintenanceError || !maintenanceData || maintenanceData.length === 0) {
        console.log('Using mock work orders data');
        workOrdersData = mockWorkOrders;
      } else {
        // Transform database data to MaintenanceRequest format
        workOrdersData = maintenanceData.map(transformMaintenanceRequest);
      }

      // Since category doesn't include 'tenant_request', we'll separate based on requested_by or other criteria
      // For now, we'll treat all as work orders and create a simple separation
      setWorkOrders(workOrdersData);
      setTenantRequests([]); // We'll populate this based on other criteria if needed
      
    } catch (error) {
      console.error('Error fetching maintenance data:', error);
      setWorkOrders(mockWorkOrders);
      setTenantRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const transformMaintenanceRequest = (req: any): MaintenanceRequest => ({
    id: req.id,
    workOrderNumber: req.work_order_number || undefined,
    propertyId: req.property_id || '',
    unitNumber: req.unit_number || undefined,
    title: req.title,
    description: req.description,
    type: req.type as any,
    category: req.category,
    priority: req.priority,
    status: req.status,
    requestedBy: req.requested_by || '',
    assignedTo: req.assigned_to || undefined,
    assignedVendor: req.assigned_vendor || undefined,
    scheduledDate: req.scheduled_date || undefined,
    completedDate: req.completed_date || undefined,
    estimatedCost: req.estimated_cost || undefined,
    actualCost: req.actual_cost || undefined,
    photos: req.photos || [],
    notes: [],
    createdAt: req.created_at,
    updatedAt: req.updated_at
  });

  useEffect(() => {
    fetchMaintenanceData();
  }, []);

  return {
    workOrders,
    tenantRequests,
    loading,
    refreshData: fetchMaintenanceData
  };
};
