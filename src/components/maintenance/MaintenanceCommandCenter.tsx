
import React, { useState } from 'react';
import { useUnifiedMaintenanceData } from '@/hooks/useUnifiedMaintenanceData';
import CommandCenterHeader from './command-center/CommandCenterHeader';
import CommandCenterTabs from './command-center/CommandCenterTabs';
import LoadingScreen from './command-center/LoadingScreen';
import { useCommandCenterHandlers } from './command-center/hooks/useCommandCenterHandlers';
import { useMobileDetection } from './command-center/hooks/useMobileDetection';

const MaintenanceCommandCenter = () => {
  const [selectedTab, setSelectedTab] = useState('executive');
  const { isMobile } = useMobileDetection();
  
  const {
    workOrders,
    tenantRequests,
    teamMembers,
    vendors,
    performanceMetrics,
    aiInsights,
    loading,
    lastUpdated,
    refreshData
  } = useUnifiedMaintenanceData();

  const {
    handleAIAction,
    handleScheduleMaintenance,
    handleUpdatePriority,
    handleAssignTask
  } = useCommandCenterHandlers();

  if (loading) {
    return <LoadingScreen />;
  }

  const totalActiveIssues = workOrders.filter(wo => ['pending', 'in_progress'].includes(wo.status)).length +
                           tenantRequests.filter(tr => tr.status === 'pending').length;
  
  const aiInsightsCount = aiInsights.filter(i => i.priority === 'high').length;
  const recordsCount = workOrders.length + tenantRequests.length;

  return (
    <div className={`min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 ${
      isMobile ? 'p-2' : 'p-4'
    }`}>
      <CommandCenterHeader
        totalActiveIssues={totalActiveIssues}
        aiInsightsCount={aiInsightsCount}
        lastUpdated={lastUpdated}
        recordsCount={recordsCount}
        teamMembersCount={teamMembers.length}
        vendorsCount={vendors.length}
        onRefreshData={refreshData}
      />

      <CommandCenterTabs
        selectedTab={selectedTab}
        onTabChange={setSelectedTab}
        workOrders={workOrders}
        tenantRequests={tenantRequests}
        teamMembers={teamMembers}
        vendors={vendors}
        performanceMetrics={performanceMetrics}
        aiInsights={aiInsights}
        onAIAction={handleAIAction}
        onScheduleMaintenance={handleScheduleMaintenance}
        onUpdatePriority={handleUpdatePriority}
        onAssignTask={handleAssignTask}
      />
    </div>
  );
};

export default MaintenanceCommandCenter;
