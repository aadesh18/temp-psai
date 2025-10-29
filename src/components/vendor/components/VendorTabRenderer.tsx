import React from 'react';
import DashboardTab from '../tabs/DashboardTab';
import JobsTab from '../tabs/JobsTab';
import MessagesTab from '../tabs/MessagesTab';
import DirectoryTab from '../tabs/DirectoryTab';
import SettingsTab from '../tabs/SettingsTab';
import ScheduleTab from '../tabs/ScheduleTab';
import { TabType } from '../types';

interface VendorTabRendererProps {
  activeTab: TabType;
  currentTime: Date;
  todayHours: number;
  weeklyHours: number;
  isClocked: boolean;
  currentStatus: string;
  activeJob: any;
  todayJobs: any[];
  completedUrgentJobs: any[];
  completedRegularJobs: any[];
  hasActiveUrgentJob: boolean;
  companyConfig: any;
  aiAlerts: any[];
  isOvertimeWeek: boolean;
  overtimeHours: number;
  hoursUntilOvertime: number;
  onTimeAction: (action: string) => Promise<void>;
  onBreakAction: (breakType: '15_minute' | '30_minute_lunch' | '60_minute_lunch') => Promise<void>;
  onShowNameTag: () => void;
  onCompleteJob: (jobId: string) => Promise<void>;
  onNavigateToTab: (tabName: string) => void;
  onShowUrgentJob: () => void;
  onAcknowledgeAlert: (alertId: string) => void;
  onStartJob: (jobId: string) => Promise<void>;
  onStartJobWorkflow: (job: any) => void;
  onReviewJob: (job: any) => void;
}

const VendorTabRenderer: React.FC<VendorTabRendererProps> = ({
  activeTab,
  currentTime,
  todayHours,
  weeklyHours,
  isClocked,
  currentStatus,
  activeJob,
  todayJobs,
  completedUrgentJobs,
  completedRegularJobs,
  hasActiveUrgentJob,
  companyConfig,
  aiAlerts,
  isOvertimeWeek,
  overtimeHours,
  hoursUntilOvertime,
  onTimeAction,
  onBreakAction,
  onShowNameTag,
  onCompleteJob,
  onNavigateToTab,
  onShowUrgentJob,
  onAcknowledgeAlert,
  onStartJob,
  onStartJobWorkflow,
  onReviewJob,
}) => {
  switch (activeTab) {
    case 'dashboard':
      return (
        <DashboardTab
          currentTime={currentTime}
          todayHours={todayHours}
          weeklyHours={weeklyHours}
          isClocked={isClocked}
          currentStatus={currentStatus}
          activeJob={activeJob}
          onTimeAction={onTimeAction}
          onBreakAction={onBreakAction}
          onShowNameTag={onShowNameTag}
          onCompleteJob={onCompleteJob}
          onNavigateToTab={onNavigateToTab}
          onShowUrgentJob={onShowUrgentJob}
          hasActiveUrgentJob={hasActiveUrgentJob}
          completedJobsCount={completedUrgentJobs.length + completedRegularJobs.length + todayJobs.filter(job => job.status === 'completed').length}
          activeJobsCount={todayJobs.filter(job => job.status !== 'completed').length}
          companyConfig={companyConfig}
          aiAlerts={aiAlerts}
          onAcknowledgeAlert={onAcknowledgeAlert}
          isOvertimeWeek={isOvertimeWeek}
          overtimeHours={overtimeHours}
          hoursUntilOvertime={hoursUntilOvertime}
        />
      );
    case 'jobs':
      return <JobsTab todayJobs={todayJobs} completedJobs={[...completedUrgentJobs, ...completedRegularJobs]} onStartJob={onStartJob} onStartJobWorkflow={onStartJobWorkflow} onReviewJob={onReviewJob} />;
    case 'messages':
      return <MessagesTab />;
    case 'directory':
      return <DirectoryTab />;
    case 'settings':
      return <SettingsTab todayHours={todayHours} currentStatus={currentStatus} />;
    case 'schedule':
      return <ScheduleTab todayJobs={todayJobs} />;
    default:
      return null;
  }
};

export default VendorTabRenderer;