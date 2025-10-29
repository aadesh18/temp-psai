import React from 'react';
import UrgentJobDetailPage from '../components/UrgentJobDetailPage';
import NavigationPage from '../components/NavigationPage';
import ArrivalConfirmationPage from '../components/ArrivalConfirmationPage';
import EnhancedJobChecklistPage from '../components/EnhancedJobChecklistPage';
import { toast } from 'sonner';

interface UrgentJobViewProps {
  viewMode: string;
  urgentJob: any;
  jobProgress: any;
  onAcceptJob: () => void;
  onStartJob: (jobId: string) => void;
  onExitUrgentJobDetail: () => void;
  onStartNavigation: (job: any) => void;
  onStartJobChecklist: (job: any) => void;
  onExitNavigation: () => void;
  onConfirmArrival: () => void;
  onExitArrivalConfirmation: () => void;
  onExitJobChecklist: () => void;
  onShowVirtualNameTag: () => void;
  onStopEmergencySounds?: () => void;
}

const UrgentJobView: React.FC<UrgentJobViewProps> = ({
  viewMode,
  urgentJob,
  jobProgress,
  onAcceptJob,
  onStartJob,
  onExitUrgentJobDetail,
  onStartNavigation,
  onStartJobChecklist,
  onExitNavigation,
  onConfirmArrival,
  onExitArrivalConfirmation,
  onExitJobChecklist,
  onShowVirtualNameTag,
  onStopEmergencySounds
}) => {
  if (viewMode === 'job-checklist' && urgentJob) {
    return (
      <EnhancedJobChecklistPage
        job={urgentJob}
        onBack={onExitJobChecklist}
        onComplete={() => {
          toast.success('Checklist completed! Adding job notes...');
          onExitJobChecklist(); // This will trigger the job notes flow
        }}
      />
    );
  }

  if (viewMode === 'arrival-confirmed' && urgentJob) {
    return (
      <ArrivalConfirmationPage
        job={urgentJob}
        onBack={onExitArrivalConfirmation}
        onShowVendorBadge={onShowVirtualNameTag}
      />
    );
  }

  if (viewMode === 'navigation' && urgentJob) {
    return (
      <NavigationPage
        job={urgentJob}
        onBack={onExitNavigation}
        onArrived={() => {
          toast.success('Arrived at job site!');
          onConfirmArrival();
        }}
      />
    );
  }

  if (viewMode === 'urgent-job-detail' && urgentJob) {
    return (
      <UrgentJobDetailPage
        job={urgentJob}
        jobProgress={jobProgress}
        onAccept={() => {
          console.log('[UrgentJobView] Accept button clicked');
          onAcceptJob();
          onStartJob(urgentJob.id);
        }}
        onDecline={onExitUrgentJobDetail}
        onBack={onExitUrgentJobDetail}
        onStartNavigation={() => {
          console.log('[UrgentJobView] Start Navigation clicked');
          onStartNavigation(urgentJob);
        }}
        onStartJobChecklist={() => {
          console.log('[UrgentJobView] Start Job Checklist clicked');
          onStartJobChecklist(urgentJob);
        }}
        onStopEmergencySounds={onStopEmergencySounds}
      />
    );
  }

  return null;
};

export default UrgentJobView;