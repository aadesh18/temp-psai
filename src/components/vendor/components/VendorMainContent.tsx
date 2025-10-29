import React from 'react';
import VendorHeader from './VendorHeader';
import VendorNavigationBar from './VendorNavigationBar';
import EmergencyAlertBanner from './EmergencyAlertBanner';
import UrgentJobView from '../views/UrgentJobView';
import JobNotesView from '../views/JobNotesView';
import FieldToolsTab from '../tabs/FieldToolsTab';
import CompletedJobReviewPage from './CompletedJobReviewPage';
import VendorTabRenderer from './VendorTabRenderer';
import { ViewMode, TabType } from '../types';
import { createUrgentJobFromWorkOrder, createUrgentJobFromAlert } from '../utils/urgentJobData';

interface VendorMainContentProps {
  user: any;
  viewMode: ViewMode;
  activeTab: TabType;
  showFieldTools: boolean;
  urgentJob: any;
  regularJob: any;
  jobProgress: any;
  isClocked: boolean;
  currentStatus: string;
  currentTime: Date;
  todayHours: number;
  weeklyHours: number;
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
  emergencyAlertRef: React.RefObject<{ stopAllSounds: () => void; acknowledgeAlert: (alertId: string) => void }>;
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
  onAcceptJob: () => void;
  setActiveTab: (tab: TabType) => void;
  setShowFieldTools: (show: boolean) => void;
  exitUrgentJobDetail: () => void;
  exitRegularJobDetail: () => void;
  startNavigation: () => void;
  startJobChecklist: () => void;
  exitNavigation: () => void;
  confirmArrival: () => void;
  exitArrivalConfirmation: () => void;
  exitJobChecklist: () => void;
  exitJobNotes: () => void;
  stopAllEmergencySounds: () => void;
  showUrgentJobDetail: (job: any) => void;
}

const VendorMainContent: React.FC<VendorMainContentProps> = ({
  user,
  viewMode,
  activeTab,
  showFieldTools,
  urgentJob,
  regularJob,
  jobProgress,
  isClocked,
  currentStatus,
  currentTime,
  todayHours,
  weeklyHours,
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
  emergencyAlertRef,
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
  onAcceptJob,
  setActiveTab,
  setShowFieldTools,
  exitUrgentJobDetail,
  exitRegularJobDetail,
  startNavigation,
  startJobChecklist,
  exitNavigation,
  confirmArrival,
  exitArrivalConfirmation,
  exitJobChecklist,
  exitJobNotes,
  stopAllEmergencySounds,
  showUrgentJobDetail,
}) => {
  // Handle field tools view
  if (showFieldTools) {
    return (
      <div className="flex flex-col h-full">
        <VendorHeader 
          user={user}
          isClocked={isClocked}
          currentStatus={currentStatus}
          onLogout={() => {
            localStorage.removeItem('vendorTechUser');
            window.location.href = '/vendor-tech';
          }}
        />
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-4">
            <button
              onClick={() => setShowFieldTools(false)}
              className="text-white hover:text-red-400 transition-colors"
            >
              ← Back to Dashboard
            </button>
          </div>
          <FieldToolsTab />
        </div>
      </div>
    );
  }

  // Handle job notes view
  if (viewMode === 'job-notes' && (urgentJob || regularJob)) {
    return (
      <JobNotesView
        urgentJob={urgentJob || regularJob}
        onBack={exitJobChecklist}
        onStopJob={exitJobNotes}
      />
    );
  }

  // Handle urgent job view modes
  if (['job-checklist', 'arrival-confirmed', 'navigation', 'urgent-job-detail'].includes(viewMode) && urgentJob) {
    return (
      <UrgentJobView
        viewMode={viewMode}
        urgentJob={urgentJob}
        jobProgress={jobProgress}
        onAcceptJob={onAcceptJob}
        onStartJob={onStartJob}
        onExitUrgentJobDetail={exitUrgentJobDetail}
        onStartNavigation={startNavigation}
        onStartJobChecklist={startJobChecklist}
        onExitNavigation={exitNavigation}
        onConfirmArrival={confirmArrival}
        onExitArrivalConfirmation={exitArrivalConfirmation}
        onExitJobChecklist={exitJobChecklist}
        onShowVirtualNameTag={onShowNameTag}
        onStopEmergencySounds={stopAllEmergencySounds}
      />
    );
  }

  // Handle completed job review
  if (viewMode === 'completed-job-review' && regularJob) {
    console.log('[VendorMainContent] ✅ Rendering CompletedJobReviewPage for regular job');
    return (
      <CompletedJobReviewPage
        job={regularJob}
        onBack={exitRegularJobDetail}
      />
    );
  }

  // Handle regular job view modes
  console.log('[VendorMainContent] 🔍 Checking regular job view:', {
    viewMode,
    hasRegularJob: !!regularJob,
    regularJob,
    shouldShowRegularJobView: ['job-checklist', 'arrival-confirmed', 'navigation', 'regular-job-detail'].includes(viewMode) && regularJob
  });
  
  if (['job-checklist', 'arrival-confirmed', 'navigation', 'regular-job-detail'].includes(viewMode) && regularJob) {
    console.log('[VendorMainContent] ✅ Rendering UrgentJobView for regular job');
    return (
      <UrgentJobView
        viewMode={viewMode === 'regular-job-detail' ? 'urgent-job-detail' : viewMode}
        urgentJob={regularJob}
        jobProgress={jobProgress}
        onAcceptJob={onAcceptJob}
        onStartJob={onStartJob}
        onExitUrgentJobDetail={exitRegularJobDetail}
        onStartNavigation={startNavigation}
        onStartJobChecklist={startJobChecklist}
        onExitNavigation={exitNavigation}
        onConfirmArrival={confirmArrival}
        onExitArrivalConfirmation={exitArrivalConfirmation}
        onExitJobChecklist={exitJobChecklist}
        onShowVirtualNameTag={onShowNameTag}
        onStopEmergencySounds={stopAllEmergencySounds}
      />
    );
  }

  return (
    <>
      <VendorHeader 
        user={user}
        isClocked={isClocked}
        currentStatus={currentStatus}
        onLogout={() => {
          localStorage.removeItem('vendorTechUser');
          window.location.href = '/vendor-tech';
        }}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-20">
        <VendorTabRenderer
          activeTab={activeTab}
          currentTime={currentTime}
          todayHours={todayHours}
          weeklyHours={weeklyHours}
          isClocked={isClocked}
          currentStatus={currentStatus}
          activeJob={activeJob}
          todayJobs={todayJobs}
          completedUrgentJobs={completedUrgentJobs}
          completedRegularJobs={completedRegularJobs}
          hasActiveUrgentJob={hasActiveUrgentJob}
          companyConfig={companyConfig}
          aiAlerts={aiAlerts}
          isOvertimeWeek={isOvertimeWeek}
          overtimeHours={overtimeHours}
          hoursUntilOvertime={hoursUntilOvertime}
          onTimeAction={onTimeAction}
          onBreakAction={onBreakAction}
          onShowNameTag={onShowNameTag}
          onCompleteJob={onCompleteJob}
          onNavigateToTab={onNavigateToTab}
          onShowUrgentJob={onShowUrgentJob}
          onAcknowledgeAlert={onAcknowledgeAlert}
          onStartJob={onStartJob}
          onStartJobWorkflow={onStartJobWorkflow}
          onReviewJob={onReviewJob}
        />
      </div>

      <VendorNavigationBar 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <EmergencyAlertBanner
        ref={emergencyAlertRef}
        onJobAccepted={(job) => {
          const urgentJobData = createUrgentJobFromWorkOrder(job);
          showUrgentJobDetail(urgentJobData);
        }}
        onJobDetailRequested={(alert) => {
          const urgentJobData = createUrgentJobFromAlert(alert);
          showUrgentJobDetail(urgentJobData);
        }}
      />
    </>
  );
};

export default VendorMainContent;