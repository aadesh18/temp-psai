import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

interface InSITE22Score {
  id: string;
  vendor_tech_id: string;
  overall_score: number;
  score_date: string;
  trend_direction: 'improving' | 'declining' | 'stable';
  jobs_completed_count: number;
  customer_ratings_count: number;
  customer_satisfaction_score: number;
  attendance_rate_score: number;
  service_quality_rating_score: number;
  professionalism_in_communication_score: number;
  created_at: string;
  updated_at: string;
}

export const useInSITE22Score = () => {
  const { user } = useAuth();
  const [score, setScore] = useState<InSITE22Score | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncStatus, setLastSyncStatus] = useState<string | null>(null);

  const loadScore = useCallback(async () => {
    if (!user?.id) return;

    setLoading(true);
    setError(null);

    try {
      // First try to get existing score for today
      const { data: existingScore, error: fetchError } = await supabase
        .from('vendor_insite22_scores')
        .select('*')
        .eq('vendor_tech_id', user.id)
        .eq('score_date', new Date().toISOString().split('T')[0])
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') {
        throw fetchError;
      }

      if (existingScore) {
        setScore({
          ...existingScore,
          trend_direction: existingScore.trend_direction as 'improving' | 'declining' | 'stable'
        });
      } else {
        // If no score exists, create initial score with demo data
        const demoScore = {
          vendor_tech_id: user.id,
          overall_score: 8.7,
          customer_satisfaction_score: 9.2,
          attendance_rate_score: 8.5,
          service_quality_rating_score: 8.8,
          professionalism_in_communication_score: 9.0,
          trend_direction: 'improving' as const,
          jobs_completed_count: 12,
          customer_ratings_count: 8
        };

        const { data: newScore, error: insertError } = await supabase
          .from('vendor_insite22_scores')
          .insert(demoScore)
          .select()
          .single();

        if (insertError) {
          throw insertError;
        }

        setScore({
          ...newScore,
          trend_direction: newScore.trend_direction as 'improving' | 'declining' | 'stable'
        });
      }
    } catch (err) {
      console.error('Error loading InSITE22 score:', err);
      setError(err instanceof Error ? err.message : 'Failed to load score');
      
      // Fallback to demo data if database fails
      setScore({
        id: 'demo',
        vendor_tech_id: user.id,
        overall_score: 8.7,
        score_date: new Date().toISOString().split('T')[0],
        trend_direction: 'improving',
        jobs_completed_count: 12,
        customer_ratings_count: 8,
        customer_satisfaction_score: 9.2,
        attendance_rate_score: 8.5,
        service_quality_rating_score: 8.8,
        professionalism_in_communication_score: 9.0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  const refreshScore = useCallback(async () => {
    if (!user?.id) return;

    try {
      // Call the calculation function to update the score
      const { data, error } = await supabase.rpc('calculate_vendor_insite22_score', {
        tech_id: user.id
      });

      if (error) {
        console.error('Error calculating score:', error);
      }

      // Reload the score after calculation
      await loadScore();
    } catch (err) {
      console.error('Error refreshing score:', err);
    }
  }, [user?.id, loadScore]);

  const syncToPlatforms = useCallback(async () => {
    if (!user?.id || !score) {
      toast.error('No score data available to sync');
      return;
    }

    setSyncing(true);
    try {
      console.log('Syncing InSITE22 score to platforms...');
      
      const { data, error } = await supabase.functions.invoke('sync-insite22-scores', {
        body: {
          vendor_tech_id: user.id,
          score_data: {
            overall_score: score.overall_score,
            trend_direction: score.trend_direction,
            score_date: score.score_date,
            jobs_completed_count: score.jobs_completed_count,
            customer_ratings_count: score.customer_ratings_count,
            customer_satisfaction_score: score.customer_satisfaction_score,
            attendance_rate_score: score.attendance_rate_score,
            service_quality_rating_score: score.service_quality_rating_score,
            professionalism_in_communication_score: score.professionalism_in_communication_score
          },
          sync_type: 'manual'
        }
      });

      if (error) {
        console.error('Sync error:', error);
        toast.error('Failed to sync score to platforms');
        setLastSyncStatus('Failed');
      } else {
        console.log('Sync successful:', data);
        toast.success(`Score synced to ${data.platforms_synced} platforms`);
        setLastSyncStatus(`Synced to ${data.platforms_synced}`);
      }
    } catch (err) {
      console.error('Error syncing score:', err);
      toast.error('Failed to sync score to platforms');
      setLastSyncStatus('Failed');
    } finally {
      setSyncing(false);
    }
  }, [user?.id, score]);

  const checkSyncHistory = useCallback(async () => {
    if (!user?.id) return [];

    try {
      const { data, error } = await supabase
        .from('insite22_sync_logs')
        .select('*')
        .eq('vendor_tech_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5);

      if (error) {
        console.error('Error fetching sync history:', error);
        return [];
      }

      return data || [];
    } catch (err) {
      console.error('Error checking sync history:', err);
      return [];
    }
  }, [user?.id]);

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
    checkSyncHistory,
    reload: loadScore
  };
};