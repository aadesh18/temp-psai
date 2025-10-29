
import { useMemo } from 'react';
import { properties, maintenanceRequests, communications, alerts } from '@/data/mock-data';
import { dashboardVendors } from '@/data/dashboard-vendors';
import { User } from '@/types';

export const useDashboardStats = (user?: User | null) => {
  return useMemo(() => {
    const totalProperties = properties.length;
    
    const statusCounts = {
      ready: properties.filter(p => p.status === 'ready').length,
      warning: properties.filter(p => p.status === 'warning').length,
      danger: properties.filter(p => p.status === 'danger').length,
    };

    const maintenanceCounts = {
      scheduled: maintenanceRequests.filter(m => m.status === 'scheduled').length,
      inProgress: maintenanceRequests.filter(m => m.status === 'in_progress').length,
      overdue: maintenanceRequests.filter(m => m.status === 'overdue').length,
    };

    const unreadCommunications = communications.filter(c => 
      !c.readBy || !c.readBy[user?.id || '']
    ).length;

    const recentAlerts = alerts
      .filter(alert => alert.isActive)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    const workOrders = maintenanceRequests
      .filter(req => ['pending', 'in_progress', 'overdue'].includes(req.status))
      .sort((a, b) => {
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      })
      .slice(0, 5);

    const vendorPerformance = dashboardVendors
      .sort((a, b) => {
        const aScore = a.inSITE22?.overallScore || a.performance.overallScore;
        const bScore = b.inSITE22?.overallScore || b.performance.overallScore;
        return bScore - aScore;
      })
      .slice(0, 5);

    const pendingTenantRequests = maintenanceRequests.filter(m => 
      m.status === 'pending' || m.status === 'submitted'
    );

    return {
      totalProperties,
      statusCounts,
      maintenanceCounts,
      unreadCommunications,
      recentAlerts,
      workOrders,
      vendorPerformance,
      pendingTenantRequests: pendingTenantRequests.length
    };
  }, [user?.id]);
};
