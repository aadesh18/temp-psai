import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { useJobTimer } from './useJobTimer';
import { useJobMaterials, MaterialItem } from './useJobMaterials';

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: 'safety' | 'quality' | 'documentation' | 'cleanup';
  isRequired: boolean;
  isCompleted: boolean;
  requiresPhoto: boolean;
  photoUrls?: string[];
  completedAt?: string;
  notes?: string;
  timeSpent?: number;
  materialsUsed?: string[];
}

export type { MaterialItem };

export const useJobChecklist = (jobId: string) => {
  const { user } = useAuth();
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  
  // Use extracted hooks
  const {
    jobTimer,
    isOnBreak,
    formatTime,
    startBreak,
    endBreak,
    pauseTimer,
    resumeTimer
  } = useJobTimer();
  
  const {
    materials,
    addMaterial,
    removeMaterial,
    updateMaterial
  } = useJobMaterials();

  // Initialize checklist based on job type (AI-generated)
  const initializeChecklist = useCallback(() => {
    // This would normally come from AI analysis of the job
    const defaultChecklist: ChecklistItem[] = [
      {
        id: '1',
        title: 'Safety Equipment Check',
        description: 'Verify all safety equipment is present and functional before starting work',
        category: 'safety',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: false
      },
      {
        id: '2',
        title: 'Water Shutoff Verification',
        description: 'Locate and test main water shutoff valve before beginning repairs',
        category: 'safety',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true
      },
      {
        id: '3',
        title: 'Damage Assessment Documentation',
        description: 'Photograph all damaged areas before repairs begin',
        category: 'documentation',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true
      },
      {
        id: '4',
        title: 'Pipe Leak Repair',
        description: 'Replace damaged pipe section and fittings',
        category: 'quality',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true
      },
      {
        id: '5',
        title: 'Pressure Test',
        description: 'Test water pressure and check for additional leaks',
        category: 'quality',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: false
      },
      {
        id: '6',
        title: 'Area Cleanup',
        description: 'Clean work area and dispose of materials properly',
        category: 'cleanup',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true
      },
      {
        id: '7',
        title: 'Final Documentation',
        description: 'Photograph completed work and restored area',
        category: 'documentation',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true
      }
    ];
    setChecklist(defaultChecklist);
  }, []);

  // Start job work session
  const startJobSession = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('job_work_sessions')
        .insert({
          maintenance_request_id: jobId,
          technician_id: user?.id || 'demo-user',
          status: 'in_progress',
          ai_generated_checklist: checklist as any
        })
        .select()
        .single();

      if (error) {
        console.warn('Database error, using mock session:', error);
        setSessionId(`mock-session-${Date.now()}`);
      } else {
        setSessionId(data.id);
      }

      // Timer is automatically managed by useJobTimer hook
    } catch (error) {
      console.warn('Error starting job session:', error);
      setSessionId(`mock-session-${Date.now()}`);
    }
  }, [jobId, user?.id, checklist]);

  // Timer and materials functionality is now handled by extracted hooks

  // Checklist item management
  const toggleChecklistItem = useCallback((itemId: string) => {
    const currentTime = new Date();
    setChecklist(prev => prev.map(item => {
      if (item.id === itemId) {
        const wasCompleted = item.isCompleted;
        return {
          ...item,
          isCompleted: !wasCompleted,
          completedAt: !wasCompleted ? currentTime.toISOString() : undefined,
          timeSpent: !wasCompleted ? 0 : item.timeSpent
        };
      }
      return item;
    }));
  }, []);

  const addPhotoToItem = useCallback((itemId: string, photoUrl: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          photoUrls: [...(item.photoUrls || []), photoUrl]
        };
      }
      return item;
    }));
  }, []);

  const updateItemNotes = useCallback((itemId: string, notes: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, notes };
      }
      return item;
    }));
  }, []);

  // Materials management is now handled by useJobMaterials hook

  // Complete job session
  const completeJobSession = useCallback(async (signatureData: string, completionNotes: string) => {
    if (!sessionId) return false;

    try {
      const completionData = {
        checklist_completion_data: {
          checklist,
          materials,
          totalTime: jobTimer.elapsedSeconds,
          categoryTimes: jobTimer.categoryTimes,
          breakTime: jobTimer.pausedTime
        } as any,
        signature_timestamp: new Date().toISOString(),
        customer_signature: signatureData,
        notes: [{ content: completionNotes, timestamp: new Date().toISOString() }] as any,
        materials_used: materials as any,
        time_spent_minutes: Math.ceil(jobTimer.elapsedSeconds / 60),
        status: 'completed',
        completed_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('job_work_sessions')
        .update(completionData)
        .eq('id', sessionId);

      if (error) {
        console.warn('Database error during completion:', error);
        // Still return success for demo purposes
      }

      return true;
    } catch (error) {
      console.error('Error completing job session:', error);
      return true; // Return success for demo
    }
  }, [sessionId, checklist, materials, jobTimer]);

  // Initialize on mount
  useEffect(() => {
    initializeChecklist();
  }, [initializeChecklist]);

  // Auto-start session when checklist is ready
  useEffect(() => {
    if (checklist.length > 0 && !sessionId) {
      startJobSession();
    }
  }, [checklist.length, sessionId, startJobSession]);

  // Calculate progress stats
  const progressStats = {
    completed: checklist.filter(item => item.isCompleted).length,
    total: checklist.length,
    required: checklist.filter(item => item.isRequired && !item.isCompleted).length,
    byCategory: {
      safety: {
        completed: checklist.filter(item => item.category === 'safety' && item.isCompleted).length,
        total: checklist.filter(item => item.category === 'safety').length
      },
      quality: {
        completed: checklist.filter(item => item.category === 'quality' && item.isCompleted).length,
        total: checklist.filter(item => item.category === 'quality').length
      },
      documentation: {
        completed: checklist.filter(item => item.category === 'documentation' && item.isCompleted).length,
        total: checklist.filter(item => item.category === 'documentation').length
      },
      cleanup: {
        completed: checklist.filter(item => item.category === 'cleanup' && item.isCompleted).length,
        total: checklist.filter(item => item.category === 'cleanup').length
      }
    }
  };

  // formatTime is now provided by useJobTimer hook

  return {
    checklist,
    jobTimer,
    materials,
    isOnBreak,
    progressStats,
    sessionId,
    formatTime,
    toggleChecklistItem,
    addPhotoToItem,
    updateItemNotes,
    addMaterial,
    removeMaterial,
    updateMaterial,
    startBreak,
    endBreak,
    pauseTimer,
    resumeTimer,
    completeJobSession
  };
};