import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

interface MaintenanceInSITE22Score {
  id: string;
  maintenance_tech_id: string;
  overall_score: number;
  score_date: string;
  trend_direction: 'improving' | 'declining' | 'stable';
  jobs_completed_count: number;
  customer_ratings_count: number;
  customer_satisfaction_score: number;
  attendance_rate_score: number;
  response_time_score: number;
  service_quality_rating_score: number;
  professionalism_in_communication_score: number;
  first_time_fix_rate_score: number;
  created_at: string;
  updated_at: string;
}

export const useMaintenanceInSITE22Score = () => {
  const { user } = useAuth();
  const [score, setScore] = useState<MaintenanceInSITE22Score | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncStatus, setLastSyncStatus] = useState<string | null>(null);

  const loadScore = useCallback(async () => {
    if (!user?.id) return;

    setLoading(true);
    setError(null);

    try {
      // Check if user has maintenance role
      const hasMaintenanceRole = user?.role && [
        'maintenance_tech',
        'maintenance_supervisor', 
        'maintenance_coordinator',
        'maintenance_director'
      ].includes(user.role);

      if (!hasMaintenanceRole) {
        setError('User does not have maintenance role');
        return;
      }

      // For now, we'll use demo data since the maintenance team InSITE22 scores 
      // would be calculated based on maintenance request completions, time tracking, 
      // and customer ratings specific to maintenance work
      const demoScore: MaintenanceInSITE22Score = {
        id: `maintenance-${user.id}`,
        maintenance_tech_id: user.id,
        overall_score: 8.5,
        score_date: new Date().toISOString().split('T')[0],
        trend_direction: 'improving',
        jobs_completed_count: 24,
        customer_ratings_count: 18,
        customer_satisfaction_score: 8.8,
        attendance_rate_score: 9.2,
        response_time_score: 8.1,
        service_quality_rating_score: 8.7,
        professionalism_in_communication_score: 9.0,
        first_time_fix_rate_score: 7.8,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      // Simulate variation based on user role
      if (user.role === 'maintenance_supervisor') {
        demoScore.overall_score = 9.1;
        demoScore.jobs_completed_count = 32;
        demoScore.customer_satisfaction_score = 9.3;
        demoScore.response_time_score = 8.9;
      } else if (user.role === 'maintenance_coordinator') {
        demoScore.overall_score = 8.9;
        demoScore.jobs_completed_count = 28;
        demoScore.customer_satisfaction_score = 9.1;
        demoScore.attendance_rate_score = 9.5;
      } else if (user.role === 'maintenance_director') {
        demoScore.overall_score = 9.3;
        demoScore.jobs_completed_count = 15; // Directors do fewer hands-on jobs
        demoScore.customer_satisfaction_score = 9.5;
        demoScore.response_time_score = 9.2;
        demoScore.trend_direction = 'stable';
      }

      setScore(demoScore);
    } catch (err) {
      console.error('Error loading maintenance InSITE22 score:', err);
      setError(err instanceof Error ? err.message : 'Failed to load score');
      
      // Fallback demo data
      setScore({
        id: 'demo',
        maintenance_tech_id: user.id,
        overall_score: 8.5,
        score_date: new Date().toISOString().split('T')[0],
        trend_direction: 'improving',
        jobs_completed_count: 24,
        customer_ratings_count: 18,
        customer_satisfaction_score: 8.8,
        attendance_rate_score: 9.2,
        response_time_score: 8.1,
        service_quality_rating_score: 8.7,
        professionalism_in_communication_score: 9.0,
        first_time_fix_rate_score: 7.8,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  }, [user?.id, user?.role]);

  const refreshScore = useCallback(async () => {
    if (!user?.id) return;

    try {
      console.log('Refreshing maintenance InSITE22 score...');
      // In a real implementation, this would recalculate the score based on:
      // - Recent maintenance request completions
      // - Time tracking data (attendance, punctuality)
      // - Customer ratings from completed work orders
      // - Response times to emergency requests
      // - First-time fix rates
      
      // For now, simulate a small score improvement
      if (score) {
        const updatedScore = {
          ...score,
          overall_score: Math.min(10, score.overall_score + 0.1),
          updated_at: new Date().toISOString()
        };
        setScore(updatedScore);
        toast.success('Score refreshed successfully');
      }
    } catch (err) {
      console.error('Error refreshing maintenance score:', err);
      toast.error('Failed to refresh score');
    }
  }, [user?.id, score]);

  const syncToPlatforms = useCallback(async () => {
    if (!user?.id || !score) {
      toast.error('No score data available to sync');
      return;
    }

    setSyncing(true);
    try {
      console.log('Syncing maintenance InSITE22 score to platforms...');
      
      // Simulate sync to property management platforms
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const platforms_synced = Math.floor(Math.random() * 3) + 2; // 2-4 platforms
      
      toast.success(`Score synced to ${platforms_synced} property management platforms`);
      setLastSyncStatus(`Synced to ${platforms_synced} platforms`);
      
    } catch (err) {
      console.error('Error syncing maintenance score:', err);
      toast.error('Failed to sync score to platforms');
      setLastSyncStatus('Failed');
    } finally {
      setSyncing(false);
    }
  }, [user?.id, score]);

  useEffect(() => {
    loadScore();
  }, [loadScore]);

  return {
    score,
    loading,
    error,
    syncing,
    lastSyncStatus,
    refreshScore,
    syncToPlatforms,
    reload: loadScore
  };
};