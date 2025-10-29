import React from 'react';
import { useEnhancedVendorTimeTracking } from '@/hooks/useEnhancedVendorTimeTracking';
import { useVendorWorkOrders } from '@/hooks/useVendorWorkOrders';
import { useVendorState } from './hooks/useVendorState';
import { useVendorActions } from './hooks/useVendorActions';
import { ViewMode, TabType } from './types';
import { createUrgentJobData, createRegularJobFromWorkOrder } from './utils/urgentJobData';
import { mockActiveJobs, mockTechnicians } from '@/data/vendorshield-mock-data';

// Components
import VendorAppLayout from './components/VendorAppLayout';
import VendorMainContent from './components/VendorMainContent';
import VirtualNameTagModal from './components/VirtualNameTagModal';

interface VendorTechnicianAppProps {
  user: any;
}

const VendorTechnicianApp: React.FC<VendorTechnicianAppProps> = ({ user }) => {
  console.log('[VendorTechnicianApp] 🚀 Component mounted/updated for user:', user?.id);

  const { 
    isClocked, 
    currentStatus, 
    todayHours,
    weeklyHours,
    clockIn, 
    clockOut, 
    startBreak, 
    endBreak,
    loading,
    companyConfig,
    aiAlerts,
    overtimeData,
    acknowledgeAlert,
    isOvertimeWeek,
    overtimeHours,
    hoursUntilOvertime
  } = useEnhancedVendorTimeTracking();
  
  const { 
    todayJobs: realTodayJobs, 
    activeJob, 
    jobHistory, 
    startJob, 
    completeJob, 
    addJobNote 
  } = useVendorWorkOrders();

  // Use mock data for investor presentation - memoize to prevent jumping work order numbers
  const todayJobs = React.useMemo(() => {
    return mockActiveJobs.length > 0 ? mockActiveJobs.map(job => ({
      ...job,
      id: job.id,
      workOrderNumber: job.workOrderNumber,
      tenantName: 'Tenant',
      tenantPhone: '(555) 123-4567',
      propertyAddress: job.address,
      scheduledDate: new Date().toISOString(),
      description: job.title,
      estimatedHours: 2,
      status: job.status
    })) : realTodayJobs;
  }, [realTodayJobs]);

  // 📊 Log job data changes
  React.useEffect(() => {
    console.log('[VendorTechnicianApp] 📊 Jobs data updated:', {
      todayJobsCount: todayJobs.length,
      activeJobCount: activeJob ? 1 : 0,
      jobHistoryCount: jobHistory.length,
      todayJobs,
      activeJob,
      jobHistory
    });
  }, [todayJobs, activeJob, jobHistory]);

  const { 
    activeTab, 
    setActiveTab, 
    currentTime, 
    showVirtualNameTag, 
    setShowVirtualNameTag, 
    viewMode, 
    urgentJob, 
    regularJob, 
    jobProgress, 
    completedUrgentJobs, 
    completedRegularJobs, 
    hasActiveUrgentJob, 
    showUrgentJobDetail, 
    exitUrgentJobDetail, 
    showRegularJobDetail, 
    exitRegularJobDetail, 
    showCompletedJobReview,
    startNavigation, 
    exitNavigation, 
    confirmArrival, 
    exitArrivalConfirmation, 
    acceptJob, 
    resetJobProgress, 
    startJobChecklist, 
    exitJobChecklist, 
    exitJobNotes 
  } = useVendorState(completeJob);
  
  const [showFieldTools, setShowFieldTools] = React.useState(false);
  const emergencyAlertRef = React.useRef<{ stopAllSounds: () => void; acknowledgeAlert: (alertId: string) => void }>(null);

  const {
    handleTimeAction,
    handleBreakAction,
    handleAcceptJob,
    stopAllEmergencySounds,
  } = useVendorActions({
    clockIn,
    clockOut,
    startBreak,
    endBreak,
    completeJob,
    acceptJob,
    emergencyAlertRef,
  });

  const handleNavigateToTab = (tabName: string) => {
    if (tabName === 'field-tools') {
      setShowFieldTools(true);
      return;
    }
    
    const validTabs = ['dashboard', 'jobs', 'messages', 'directory', 'settings', 'schedule'] as const;
    if (validTabs.includes(tabName as any)) {
      setActiveTab(tabName as any);
    }
  };

  const handleStartJobWorkflow = (job: any) => {
    const regularJobData = createRegularJobFromWorkOrder(job);
    resetJobProgress();
    showRegularJobDetail(regularJobData);
  };

  const handleReviewJob = (job: any) => {
    console.log('[VendorTechnicianApp] 🔍 Review button clicked for job:', job);
    // Pass the completed job as-is to preserve status/completedAt
    showCompletedJobReview(job);
    console.log('[VendorTechnicianApp] ✅ showCompletedJobReview called, should switch to completed-job-review view');
  };

  return (
    <VendorAppLayout>
      <VendorMainContent
        user={user}
        viewMode={viewMode}
        activeTab={activeTab}
        showFieldTools={showFieldTools}
        urgentJob={urgentJob}
        regularJob={regularJob}
        jobProgress={jobProgress}
        isClocked={isClocked}
        currentStatus={currentStatus}
        currentTime={currentTime}
        todayHours={todayHours}
        weeklyHours={weeklyHours}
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
        emergencyAlertRef={emergencyAlertRef}
        onTimeAction={handleTimeAction}
        onBreakAction={handleBreakAction}
        onShowNameTag={() => setShowVirtualNameTag(true)}
        onCompleteJob={completeJob}
        onNavigateToTab={handleNavigateToTab}
        onShowUrgentJob={() => {
          const urgentJobData = createUrgentJobData();
          resetJobProgress();
          showUrgentJobDetail(urgentJobData);
        }}
        onAcknowledgeAlert={acknowledgeAlert}
        onStartJob={startJob}
        onStartJobWorkflow={handleStartJobWorkflow}
        onReviewJob={handleReviewJob}
        onAcceptJob={handleAcceptJob}
        setActiveTab={setActiveTab}
        setShowFieldTools={setShowFieldTools}
        exitUrgentJobDetail={exitUrgentJobDetail}
        exitRegularJobDetail={exitRegularJobDetail}
        startNavigation={() => startNavigation(urgentJob || regularJob)}
        startJobChecklist={() => startJobChecklist(urgentJob || regularJob)}
        exitNavigation={exitNavigation}
        confirmArrival={confirmArrival}
        exitArrivalConfirmation={exitArrivalConfirmation}
        exitJobChecklist={exitJobChecklist}
        exitJobNotes={exitJobNotes}
        stopAllEmergencySounds={stopAllEmergencySounds}
        showUrgentJobDetail={showUrgentJobDetail}
      />
      
      <VirtualNameTagModal
        isVisible={showVirtualNameTag}
        onClose={() => {
          console.log('Closing VirtualNameTag modal, current viewMode:', viewMode);
          setShowVirtualNameTag(false);
          console.log('ViewMode after closing modal should remain:', viewMode);
        }}
        user={user}
        activeJob={urgentJob || regularJob || activeJob}
        jobLocation={urgentJob?.coordinates || regularJob?.coordinates}
        currentViewMode={viewMode}
        onEndSession={exitArrivalConfirmation}
      />
    </VendorAppLayout>
  );
};

export default VendorTechnicianApp;