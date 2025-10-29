import { useState, useEffect } from 'react';

type TabType = 'dashboard' | 'jobs' | 'messages' | 'directory' | 'settings' | 'schedule';
type ViewMode = 'dashboard' | 'job-work' | 'urgent-job-detail' | 'regular-job-detail' | 'navigation' | 'arrival-confirmed' | 'job-checklist' | 'job-notes' | 'completed-job-review';

export const useVendorState = (onCompleteJob?: (jobId: string) => void) => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showVirtualNameTag, setShowVirtualNameTag] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [activeJob, setActiveJob] = useState<any>(null);
  const [urgentJob, setUrgentJob] = useState<any>(null);
  const [regularJob, setRegularJob] = useState<any>(null);
  const [completedUrgentJobs, setCompletedUrgentJobs] = useState<any[]>([]);
  const [completedRegularJobs, setCompletedRegularJobs] = useState<any[]>([]);
  const [hasActiveUrgentJob, setHasActiveUrgentJob] = useState(true); // Demo: start with active urgent job
  
  // Job progress state
  const [jobProgress, setJobProgress] = useState({
    isAccepted: false,
    isEnRoute: false,
    hasArrived: false,
    trackingActive: false
  });

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const startJobWork = (job: any) => {
    setActiveJob(job);
    setViewMode('job-work');
  };

  const exitJobWork = () => {
    setActiveJob(null);
    setViewMode('dashboard');
  };

  const showUrgentJobDetail = (job: any) => {
    setUrgentJob(job);
    setViewMode('urgent-job-detail');
  };

  const exitUrgentJobDetail = () => {
    setUrgentJob(null);
    setViewMode('dashboard');
  };

  const showRegularJobDetail = (job: any) => {
    console.log('[useVendorState] 🔍 showRegularJobDetail called with job:', job);
    setRegularJob(job);
    setViewMode('regular-job-detail');
    console.log('[useVendorState] ✅ Set regularJob and viewMode to regular-job-detail');
  };

  const exitRegularJobDetail = () => {
    setRegularJob(null);
    setViewMode('dashboard');
  };

  const showCompletedJobReview = (job: any) => {
    console.log('[useVendorState] 🔍 showCompletedJobReview called with job:', job);
    setRegularJob(job);
    setViewMode('completed-job-review');
    console.log('[useVendorState] ✅ Set regularJob and viewMode to completed-job-review');
  };

  const startNavigation = (job: any) => {
    setActiveJob(job);
    setJobProgress(prev => ({ ...prev, isEnRoute: true, trackingActive: true }));
    setViewMode('navigation');
  };

  const exitNavigation = () => {
    // Return to the appropriate job detail view
    if (urgentJob) {
      setViewMode('urgent-job-detail');
    } else if (regularJob) {
      setViewMode('regular-job-detail');
    }
  };

  const confirmArrival = () => {
    setJobProgress(prev => ({ ...prev, hasArrived: true }));
    setViewMode('arrival-confirmed');
  };

  const exitArrivalConfirmation = () => {
    // Return to the appropriate job detail view
    if (urgentJob) {
      setViewMode('urgent-job-detail');
    } else if (regularJob) {
      setViewMode('regular-job-detail');
    }
  };

  // Job progress actions
  const acceptJob = () => {
    setJobProgress(prev => ({ ...prev, isAccepted: true }));
  };

  const startJobChecklist = (job: any) => {
    setActiveJob(job);
    setViewMode('job-checklist');
  };

  const exitJobChecklist = () => {
    setViewMode('job-notes');
  };

  const startJobNotes = () => {
    setViewMode('job-notes');
  };

  const exitJobNotes = () => {
    // Mark urgent job as completed if we have one
    if (urgentJob) {
      markUrgentJobComplete(urgentJob);
    }
    // Mark regular job as completed if we have one
    if (regularJob) {
      markRegularJobComplete(regularJob);
    }
    setViewMode('dashboard');
    setUrgentJob(null);
    setRegularJob(null);
    resetJobProgress();
  };

  const markUrgentJobComplete = (job: any) => {
    const completedJob = {
      ...job,
      status: 'completed',
      completedAt: new Date().toISOString()
    };
    setCompletedUrgentJobs(prev => [completedJob, ...prev]);
    setHasActiveUrgentJob(false); // Hide urgent button after completion
  };

  const markRegularJobComplete = (job: any) => {
    const completedJob = {
      ...job,
      status: 'completed',
      completedAt: new Date().toISOString()
    };
    setCompletedRegularJobs(prev => [completedJob, ...prev]);
    
    // Also update the original job in todayJobs through callback
    if (onCompleteJob && job.id) {
      onCompleteJob(job.id);
    }
  };

  const resetJobProgress = () => {
    setJobProgress({
      isAccepted: false,
      isEnRoute: false,
      hasArrived: false,
      trackingActive: false
    });
  };

  return {
    activeTab,
    setActiveTab,
    currentTime,
    showVirtualNameTag,
    setShowVirtualNameTag,
    viewMode,
    setViewMode,
    activeJob,
    setActiveJob,
    urgentJob,
    setUrgentJob,
    regularJob,
    setRegularJob,
    jobProgress,
    completedUrgentJobs,
    completedRegularJobs,
    hasActiveUrgentJob,
    startJobWork,
    exitJobWork,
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
    startJobNotes,
    exitJobNotes,
    markUrgentJobComplete,
    markRegularJobComplete
  };
};