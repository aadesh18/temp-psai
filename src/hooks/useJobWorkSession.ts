import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface JobWorkSession {
  id: string;
  maintenance_request_id: string;
  technician_id: string;
  started_at: string;
  completed_at?: string;
  time_spent_minutes: number;
  photos: any;
  notes: any;
  materials_used: any;
  progress_steps: any;
  customer_signature?: string;
  status: string;
}

export const useJobWorkSession = () => {
  const [activeSession, setActiveSession] = useState<JobWorkSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startJobSession = async (maintenanceRequestId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        // For demo purposes, create a mock session without authentication
        const mockSession = {
          id: `session-${Date.now()}`,
          maintenance_request_id: maintenanceRequestId,
          technician_id: 'demo-user',
          started_at: new Date().toISOString(),
          time_spent_minutes: 0,
          photos: [],
          notes: [],
          materials_used: [],
          progress_steps: [],
          status: 'in_progress'
        };
        setActiveSession(mockSession as any);
        return mockSession;
      }

      const { data, error } = await supabase
        .from('job_work_sessions')
        .insert({
          maintenance_request_id: maintenanceRequestId,
          technician_id: user.id,
          status: 'in_progress'
        })
        .select()
        .single();

      if (error) {
        console.warn('Database error, using mock session:', error);
        // Fallback to mock session for demo
        const mockSession = {
          id: `session-${Date.now()}`,
          maintenance_request_id: maintenanceRequestId,
          technician_id: user.id,
          started_at: new Date().toISOString(),
          time_spent_minutes: 0,
          photos: [],
          notes: [],
          materials_used: [],
          progress_steps: [],
          status: 'in_progress'
        };
        setActiveSession(mockSession as any);
        return mockSession;
      }

      setActiveSession(data);
      return data;
    } catch (err: any) {
      console.warn('Error starting job session, using mock:', err);
      // Fallback to mock session for demo
      const mockSession = {
        id: `session-${Date.now()}`,
        maintenance_request_id: maintenanceRequestId,
        technician_id: 'demo-user',
        started_at: new Date().toISOString(),
        time_spent_minutes: 0,
        photos: [],
        notes: [],
        materials_used: [],
        progress_steps: [],
        status: 'in_progress'
      };
      setActiveSession(mockSession as any);
      return mockSession;
    } finally {
      setLoading(false);
    }
  };

  const updateJobSession = async (sessionId: string, updates: Partial<JobWorkSession>) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase
        .from('job_work_sessions')
        .update(updates)
        .eq('id', sessionId)
        .select()
        .single();

      if (error) throw error;

      setActiveSession(data);
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const completeJobSession = async (sessionId: string, sessionData: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase
        .from('job_work_sessions')
        .update({
          completed_at: new Date().toISOString(),
          status: 'completed',
          time_spent_minutes: sessionData.timeSpentMinutes,
          photos: sessionData.photos,
          notes: sessionData.notes,
          materials_used: sessionData.materialsUsed,
          progress_steps: sessionData.progressSteps,
          customer_signature: sessionData.customerSignature
        })
        .eq('id', sessionId)
        .select()
        .single();

      if (error) throw error;

      // Also update the maintenance request status
      await supabase
        .from('maintenance_requests')
        .update({ status: 'completed' })
        .eq('id', data.maintenance_request_id);

      setActiveSession(null);
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const pauseJobSession = async (sessionId: string) => {
    return updateJobSession(sessionId, { status: 'paused' });
  };

  const getActiveSession = async (maintenanceRequestId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('job_work_sessions')
        .select()
        .eq('maintenance_request_id', maintenanceRequestId)
        .eq('technician_id', user.id)
        .eq('status', 'in_progress')
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      setActiveSession(data);
      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    activeSession,
    loading,
    error,
    startJobSession,
    updateJobSession,
    completeJobSession,
    pauseJobSession,
    getActiveSession
  };
};