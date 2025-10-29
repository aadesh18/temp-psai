import React from 'react';
import JobNotesPage from '../components/JobNotesPage';
import { useJobTimer } from '@/hooks/useJobTimer';

interface JobNotesViewProps {
  urgentJob: any;
  onBack: () => void;
  onStopJob: () => void;
}

const JobNotesView: React.FC<JobNotesViewProps> = ({
  urgentJob,
  onBack,
  onStopJob
}) => {
  const { jobTimer, formatTime } = useJobTimer();

  return (
    <JobNotesPage
      job={urgentJob}
      jobTimer={jobTimer}
      formatTime={formatTime}
      onBack={onBack}
      onStopJob={onStopJob}
    />
  );
};

export default JobNotesView;