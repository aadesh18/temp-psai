import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '@/types';
import MaintenanceTimeClockCard from '../components/MaintenanceTimeClockCard';
import MaintenanceBreakSelectionModal from '../components/MaintenanceBreakSelectionModal';
import MaintenanceSocialFeed from '../components/MaintenanceSocialFeed';
import { useMaintenanceInSITE22Score } from '@/hooks/useMaintenanceInSITE22Score';
import { useTimeActions } from '@/hooks/maintenance/useTimeActions';
import { useDashboardData } from '@/hooks/maintenance/useDashboardData';
import { DashboardWelcomeSection } from './components/DashboardWelcomeSection';
import { DashboardMetricsGrid } from './components/DashboardMetricsGrid';
import { HighLevelStatsCards } from './components/HighLevelStatsCards';
import { RecentJobsCard } from './components/RecentJobsCard';
import { PerformanceScoreSection } from './components/PerformanceScoreSection';
import { useCurrentTime } from '@/hooks/maintenance/useCurrentTime';

interface MaintenanceDashboardTabProps {
  user: User | null;
}

const MaintenanceDashboardTab: React.FC<MaintenanceDashboardTabProps> = ({ user }) => {
  const navigate = useNavigate();
  const currentTime = useCurrentTime();
  
  // Custom hooks for data and state management
  const { dashboardData, recentJobs } = useDashboardData();
  const timeActions = useTimeActions();
  
  // InSITE22 Score functionality
  const {
    score: insite22Score,
    loading: scoreLoading,
    syncing: scoreSyncing,
    lastSyncStatus,
    refreshScore,
    syncToPlatforms
  } = useMaintenanceInSITE22Score();

  const isHighLevel = user?.role && ['maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role);

  return (
    <div className="space-y-4">
      <DashboardWelcomeSection userName={user?.name} isHighLevel={isHighLevel} />

      <MaintenanceTimeClockCard
        currentTime={currentTime}
        todayHours={timeActions.todayHours}
        isClocked={timeActions.isClocked}
        currentStatus={timeActions.currentStatus.replace('_', ' ')}
        onTimeAction={timeActions.handleTimeAction}
        onBreakClick={timeActions.handleBreakClick}
      />

      <DashboardMetricsGrid 
        dashboardData={dashboardData} 
        onNavigate={navigate} 
      />

      {isHighLevel && (
        <HighLevelStatsCards
          lowStockItems={dashboardData.lowStockItems}
          accessibleProperties={dashboardData.accessibleProperties}
        />
      )}

      <RecentJobsCard jobs={recentJobs} />

      <MaintenanceSocialFeed />

      <PerformanceScoreSection
        score={insite22Score}
        loading={scoreLoading}
        syncing={scoreSyncing}
        lastSyncStatus={lastSyncStatus}
        onRefresh={refreshScore}
        onSync={syncToPlatforms}
      />

      <MaintenanceBreakSelectionModal
        isOpen={timeActions.showBreakModal}
        onClose={() => timeActions.setShowBreakModal(false)}
        onSelectBreakType={timeActions.handleBreakTypeSelection}
        companyConfig={timeActions.companyConfig}
      />
    </div>
  );
};

export default MaintenanceDashboardTab;