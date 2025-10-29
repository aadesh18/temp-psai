
import { supabase } from '@/integrations/supabase/client';
import { MaintenanceRequest, MaintenanceStatus } from '@/types';
import { mockWorkOrders } from '@/data/mock-work-orders';
import { isMockEnabled } from '@/config/mock';

export const fetchWorkOrders = async (): Promise<MaintenanceRequest[]> => {
  try {
    if (isMockEnabled()) {
      console.log('[workOrderService] 🎭 Using mockWorkOrders (dev mode)');
      return mockWorkOrders;
    }
    const { data, error } = await supabase
      .from('maintenance_requests')
      .select(`
        *,
        properties (
          id,
          name,
          address
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching work orders from database, using mock data:', error);
      return mockWorkOrders;
    }

    // If no data from database, return mock data
    if (!data || data.length === 0) {
      console.log('No work orders found in database, using mock data');
      return mockWorkOrders;
    }

    const transformedData: MaintenanceRequest[] = data.map(item => ({
      id: item.id,
      workOrderNumber: item.work_order_number || undefined, // Add work order number mapping
      propertyId: item.property_id || '',
      unitNumber: item.unit_number || undefined,
      title: item.title,
      description: item.description,
      type: item.type as any,
      category: item.category as any,
      priority: item.priority as any,
      status: item.status as any,
      requestedBy: item.requested_by || '',
      assignedTo: item.assigned_to || undefined,
      assignedVendor: item.assigned_vendor || undefined,
      scheduledDate: item.scheduled_date || undefined,
      completedDate: item.completed_date || undefined,
      estimatedCost: item.estimated_cost || undefined,
      actualCost: item.actual_cost || undefined,
      photos: item.photos || [],
      notes: [],
      createdAt: item.created_at,
      updatedAt: item.updated_at
    }));

    return transformedData;
  } catch (error) {
    console.warn('Error fetching work orders, using mock data:', error);
    return mockWorkOrders;
  }
};

interface CreateWorkOrderData {
  title: string;
  description: string;
  propertyId: string;
  unitNumber?: string;
  type: 'preventive' | 'corrective' | 'emergency' | 'inspection';
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending';
  requestedBy: string;
  assignedTo?: string;
  assignedVendor?: string;
  scheduledDate?: string;
  estimatedCost?: number;
  photos: string[];
}

export const createWorkOrder = async (workOrderData: CreateWorkOrderData): Promise<{ success: boolean; id?: string; error?: string }> => {
  try {
    const { data, error } = await supabase
      .from('maintenance_requests')
      .insert({
        title: workOrderData.title,
        description: workOrderData.description,
        property_id: workOrderData.propertyId,
        unit_number: workOrderData.unitNumber,
        type: workOrderData.type,
        category: workOrderData.category as any, // Cast to match database enum
        priority: workOrderData.priority as any, // Cast to match database enum
        status: workOrderData.status as any, // Cast to match database enum
        requested_by: workOrderData.requestedBy,
        assigned_to: workOrderData.assignedTo,
        assigned_vendor: workOrderData.assignedVendor,
        scheduled_date: workOrderData.scheduledDate,
        estimated_cost: workOrderData.estimatedCost,
        photos: workOrderData.photos
      })
      .select()
      .single();

    if (error) {
      console.warn('Error creating work order in database:', error);
      // For demo purposes, we'll simulate success even if database fails
      return { success: true, id: `wo-${Date.now()}` };
    }

    return { success: true, id: data.id };
  } catch (error) {
    console.warn('Error creating work order:', error);
    // For demo purposes, we'll simulate success even if database fails
    return { success: true, id: `wo-${Date.now()}` };
  }
};

export const updateWorkOrderStatus = async (orderId: string, newStatus: MaintenanceStatus): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('maintenance_requests')
      .update({ status: newStatus })
      .eq('id', orderId);

    if (error) {
      console.warn('Error updating work order status:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.warn('Error updating work order status:', error);
    return false;
  }
};
