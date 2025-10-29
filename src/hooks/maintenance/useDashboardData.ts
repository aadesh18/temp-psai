import { useMemo } from 'react';

export interface DashboardData {
  assignedJobs: number;
  urgentJobs: number;
  completedToday: number;
  pendingApprovals: number;
  lowStockItems: number;
  accessibleProperties: number;
}

export interface RecentJob {
  id: string;
  property: string;
  unit: string;
  type: string;
  priority: 'urgent' | 'high' | 'medium' | 'normal';
  status: 'in_progress' | 'scheduled' | 'pending';
}

export const useDashboardData = () => {
  // Mock data - will be replaced with real data from API
  const dashboardData: DashboardData = useMemo(() => ({
    assignedJobs: 8,
    urgentJobs: 2,
    completedToday: 5,
    pendingApprovals: 1,
    lowStockItems: 3,
    accessibleProperties: 12
  }), []);

  const recentJobs: RecentJob[] = useMemo(() => [
    {
      id: '1',
      property: 'Sunset Apartments',
      unit: '4B',
      type: 'HVAC Repair',
      priority: 'urgent' as const,
      status: 'in_progress' as const
    },
    {
      id: '2',
      property: 'Downtown Plaza',
      unit: 'Lobby',
      type: 'Lighting Fixture',
      priority: 'medium' as const,
      status: 'scheduled' as const
    },
    {
      id: '3',
      property: 'Garden View Complex',
      unit: '2A',
      type: 'Plumbing',
      priority: 'high' as const,
      status: 'pending' as const
    }
  ], []);

  return {
    dashboardData,
    recentJobs
  };
};
