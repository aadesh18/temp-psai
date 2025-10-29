
import { useState, useEffect } from 'react';
import { MaintenanceRequest } from '@/types';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { VendorLocation } from '@/components/maintenance/vendor-ecosystem/types';
import { useVendorData } from '@/components/maintenance/vendor-ecosystem/hooks/useVendorData';
import { useTeamData } from '@/components/maintenance/team-dispatch/hooks/useTeamData';
import { useMaintenanceData } from './maintenance/useMaintenanceData';
import { useAIInsights, AIInsight } from './maintenance/useAIInsights';
import { usePerformanceMetrics, PerformanceMetrics } from './maintenance/usePerformanceMetrics';
import { useRealTimeSubscriptions } from './maintenance/useRealTimeSubscriptions';

export interface UnifiedMaintenanceData {
  workOrders: MaintenanceRequest[];
  tenantRequests: MaintenanceRequest[];
  teamMembers: MaintenanceTeamMember[];
  vendors: VendorLocation[];
  activeEmergencies: any[];
  performanceMetrics: PerformanceMetrics | null;
  aiInsights: AIInsight[];
  loading: boolean;
  lastUpdated: Date;
}

export const useUnifiedMaintenanceData = () => {
  const [data, setData] = useState<UnifiedMaintenanceData>({
    workOrders: [],
    tenantRequests: [],
    teamMembers: [],
    vendors: [],
    activeEmergencies: [],
    performanceMetrics: null,
    aiInsights: [],
    loading: true,
    lastUpdated: new Date(),
  });

  const { teamMembers } = useTeamData();
  const vendors = useVendorData();
  const { workOrders, tenantRequests, loading: maintenanceLoading, refreshData: refreshMaintenanceData } = useMaintenanceData();
  const { generateAIInsights } = useAIInsights();
  const { calculatePerformanceMetrics } = usePerformanceMetrics();

  const refreshData = () => {
    refreshMaintenanceData();
    updateDerivedData();
  };

  const updateDerivedData = () => {
    // Generate AI insights based on current data
    const aiInsights = generateAIInsights(workOrders, teamMembers, vendors);

    // Calculate performance metrics - now passing all 3 required arguments
    const performanceMetrics = calculatePerformanceMetrics(workOrders, teamMembers, vendors);

    setData(prev => ({
      ...prev,
      workOrders,
      tenantRequests,
      teamMembers,
      vendors,
      activeEmergencies: [], // TODO: Implement emergency detection
      performanceMetrics,
      aiInsights,
      loading: maintenanceLoading,
      lastUpdated: new Date(),
    }));
  };

  useEffect(() => {
    updateDerivedData();
  }, [workOrders, tenantRequests, teamMembers, vendors, maintenanceLoading]);

  useRealTimeSubscriptions(refreshData);

  return { ...data, refreshData };
};
