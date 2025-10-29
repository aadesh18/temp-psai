import React from 'react';
import { Button } from '@/components/ui/button';
import { Smartphone } from 'lucide-react';
import SocialFeed from '../components/SocialFeed';
import BreakSelectionModal from '../components/BreakSelectionModal';
import InSITE22ScoreCard from '../components/InSITE22ScoreCard';
import TimeClockCard from '../components/TimeClockCard';
import ActiveJobCard from '../components/ActiveJobCard';
import MetricCardsGrid from '../components/MetricCardsGrid';
import DashboardAlerts from '../components/DashboardAlerts';
import { useInSITE22Score } from '@/hooks/useInSITE22Score';

interface DashboardTabProps {
  currentTime: Date;
  todayHours: number;
  weeklyHours?: number;
  isClocked: boolean;
  currentStatus: string;
  activeJob: any;
  onTimeAction: (action: string) => void;
  onBreakAction?: (breakType: '15_minute' | '30_minute_lunch' | '60_minute_lunch') => void;
  onShowNameTag: () => void;
  onCompleteJob: (jobId: string) => void;
  onNavigateToTab?: (tabName: string) => void;
  onShowUrgentJob?: () => void;
  hasActiveUrgentJob?: boolean;
  completedJobsCount?: number;
  activeJobsCount?: number;
  // Enhanced features
  companyConfig?: any;
  aiAlerts?: any[];
  onAcknowledgeAlert?: (alertId: string) => void;
  isOvertimeWeek?: boolean;
  overtimeHours?: number;
  hoursUntilOvertime?: number;
}

const DashboardTab: React.FC<DashboardTabProps> = ({
  currentTime,
  todayHours,
  weeklyHours = 0,
  isClocked,
  currentStatus,
  activeJob,
  onTimeAction,
  onBreakAction,
  onShowNameTag,
  onCompleteJob,
  onNavigateToTab,
  onShowUrgentJob,
  hasActiveUrgentJob = true,
  completedJobsCount = 0,
  activeJobsCount = 0,
  companyConfig,
  aiAlerts = [],
  onAcknowledgeAlert,
  isOvertimeWeek = false,
  overtimeHours = 0,
  hoursUntilOvertime = 40
}) => {
  const [showBreakModal, setShowBreakModal] = React.useState(false);
  const { 
    score: insite22Score, 
    loading: insite22Loading, 
    syncing: insite22Syncing,
    lastSyncStatus,
    syncToPlatforms,
    refreshScore
  } = useInSITE22Score();
  
  const handleBreakClick = () => {
    if (companyConfig) {
      setShowBreakModal(true);
    } else {
      // Fallback to simple break
      onTimeAction('break_start');
    }
  };

  const handleBreakSelection = (breakType: '15_minute' | '30_minute_lunch' | '60_minute_lunch') => {
    if (onBreakAction) {
      onBreakAction(breakType);
    } else {
      onTimeAction('break_start');
    }
  };

  return (
    <div className="space-y-4 pb-32">
      {/* Extra bottom padding to ensure content can scroll above bottom navigation */}
      {/* Dashboard Alerts */}
      <DashboardAlerts
        aiAlerts={aiAlerts}
        onAcknowledgeAlert={onAcknowledgeAlert}
        weeklyHours={weeklyHours}
        overtimeHours={overtimeHours}
        hoursUntilOvertime={hoursUntilOvertime}
        isOvertimeWeek={isOvertimeWeek}
      />

      {/* Time Clock Card */}
      <TimeClockCard
        currentTime={currentTime}
        todayHours={todayHours}
        isClocked={isClocked}
        currentStatus={currentStatus}
        hasActiveUrgentJob={hasActiveUrgentJob}
        onTimeAction={onTimeAction}
        onBreakClick={handleBreakClick}
        onShowUrgentJob={onShowUrgentJob}
      />

      {/* Active Job Card */}
      <ActiveJobCard
        activeJob={activeJob}
        onShowNameTag={onShowNameTag}
        onCompleteJob={onCompleteJob}
      />

      {/* Enhanced 3D Metric Cards */}
      <MetricCardsGrid
        completedJobsCount={completedJobsCount}
        activeJobsCount={activeJobsCount}
        onNavigateToTab={onNavigateToTab}
      />

      {/* Social Feed */}
      <SocialFeed />

      {/* InSITE22 Score Card */}
      <InSITE22ScoreCard 
        score={insite22Score} 
        loading={insite22Loading} 
        syncing={insite22Syncing}
        lastSyncStatus={lastSyncStatus}
        onSync={syncToPlatforms}
        onRefresh={refreshScore}
      />

      {/* Field Tools Access Button */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 border border-gray-700">
        <Button
          onClick={() => onNavigateToTab?.('field-tools')}
          className="w-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center gap-2"
        >
          <Smartphone className="h-5 w-5" />
          Access Field Tools
        </Button>
      </div>

      {/* Break Selection Modal */}
      <BreakSelectionModal
        isOpen={showBreakModal}
        onClose={() => setShowBreakModal(false)}
        onSelectBreakType={handleBreakSelection}
        companyConfig={companyConfig}
      />
    </div>
  );
};

export default DashboardTab;