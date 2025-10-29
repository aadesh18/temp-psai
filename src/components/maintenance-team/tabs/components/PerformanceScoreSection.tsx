import React from 'react';
import { Award } from 'lucide-react';
import MaintenanceInSITE22ScoreCard from '../../components/MaintenanceInSITE22ScoreCard';

interface MaintenanceInSITE22Score {
  overall_score: number;
  trend_direction: 'improving' | 'stable' | 'declining';
  customer_satisfaction_score: number;
  attendance_rate_score: number;
  response_time_score: number;
  jobs_completed_count: number;
  customer_ratings_count: number;
  first_time_fix_rate_score: number;
}

interface PerformanceScoreSectionProps {
  score: MaintenanceInSITE22Score;
  loading: boolean;
  syncing: boolean;
  lastSyncStatus: string | null;
  onRefresh: () => void;
  onSync: () => void;
}

export const PerformanceScoreSection: React.FC<PerformanceScoreSectionProps> = ({
  score,
  loading,
  syncing,
  lastSyncStatus,
  onRefresh,
  onSync
}) => {
  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold text-white flex items-center">
        <Award className="h-5 w-5 mr-2 text-yellow-400" />
        My Performance Score
      </h3>
      <MaintenanceInSITE22ScoreCard
        score={score}
        loading={loading}
        syncing={syncing}
        lastSyncStatus={lastSyncStatus}
        onRefresh={onRefresh}
        onSync={onSync}
      />
    </div>
  );
};
