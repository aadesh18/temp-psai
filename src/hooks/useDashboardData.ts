import { useState, useEffect, useMemo } from 'react';
import { useDashboardStats } from '@/hooks/useDashboardStats';
import { User } from '@/types';

interface DashboardDataState {
  data: ReturnType<typeof useDashboardStats>;
  loading: boolean;
  error: string | null;
}

export const useDashboardData = (user?: User | null) => {
  const [state, setState] = useState<DashboardDataState>({
    data: {} as ReturnType<typeof useDashboardStats>,
    loading: true,
    error: null
  });

  const dashboardStats = useDashboardStats(user);

  useEffect(() => {
    try {
      // Simulate async data loading and validation
      const timer = setTimeout(() => {
        // Basic data validation
        const isValidData = dashboardStats && 
          typeof dashboardStats.totalProperties === 'number' &&
          dashboardStats.statusCounts &&
          dashboardStats.maintenanceCounts;

        if (isValidData) {
          setState({
            data: dashboardStats,
            loading: false,
            error: null
          });
        } else {
          setState({
            data: dashboardStats,
            loading: false,
            error: 'Invalid dashboard data format'
          });
        }
      }, 100); // Small delay to show loading state

      return () => clearTimeout(timer);
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }));
    }
  }, [dashboardStats, user?.id]);

  const mockTenantRequests = useMemo(() => {
    if (!dashboardStats.workOrders) return [];
    
    return dashboardStats.workOrders.map(order => ({
      id: order.id,
      title: order.title,
      description: order.description,
      type: 'corrective' as const,
      category: order.category,
      priority: order.priority,
      status: order.status,
      requestedBy: user?.id || 'system',
      assignedTo: order.assignedTo,
      assignedVendor: order.assignedVendor,
      scheduledDate: order.scheduledDate,
      completedDate: order.completedDate,
      estimatedCost: order.estimatedCost,
      actualCost: order.actualCost,
      photos: order.photos || [],
      notes: order.notes || [],
      createdAt: order.createdAt,
      updatedAt: order.updatedAt || order.createdAt,
      propertyId: order.propertyId,
      unitNumber: order.unitNumber
    }));
  }, [dashboardStats.workOrders, user?.id]);

  return {
    ...state,
    mockTenantRequests,
    refreshData: () => {
      setState(prev => ({ ...prev, loading: true, error: null }));
    }
  };
};