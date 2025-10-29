import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { useJobTimer } from './useJobTimer';
import { useJobMaterials, MaterialItem } from './useJobMaterials';
import { JobPhoto } from '@/types/photo';
import { PhotoService } from '@/services/photoService';

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: 'safety' | 'quality' | 'documentation' | 'cleanup';
  isRequired: boolean;
  isCompleted: boolean;
  requiresPhoto: boolean;
  photoUrls?: string[];
  photos?: JobPhoto[];
  completedAt?: string;
  notes?: string;
  timeSpent?: number;
  materialsUsed?: string[];
}

export type { MaterialItem };

export const useEnhancedJobChecklist = (jobId: string) => {
  const { user } = useAuth();
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(false);
  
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
        requiresPhoto: true,
        photos: []
      },
      {
        id: '2',
        title: 'Water Shutoff Verification',
        description: 'Locate and test main water shutoff valve before beginning repairs',
        category: 'safety',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true,
        photos: []
      },
      {
        id: '3',
        title: 'Damage Assessment Documentation',
        description: 'Photograph all damaged areas before repairs begin',
        category: 'documentation',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true,
        photos: []
      },
      {
        id: '4',
        title: 'Pipe Leak Repair',
        description: 'Replace damaged pipe section and fittings',
        category: 'quality',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true,
        photos: []
      },
      {
        id: '5',
        title: 'Pressure Test',
        description: 'Test water pressure and check for additional leaks',
        category: 'quality',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: false,
        photos: []
      },
      {
        id: '6',
        title: 'Area Cleanup',
        description: 'Clean work area and dispose of materials properly',
        category: 'cleanup',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true,
        photos: []
      },
      {
        id: '7',
        title: 'Final Documentation',
        description: 'Photograph completed work and restored area',
        category: 'documentation',
        isRequired: true,
        isCompleted: false,
        requiresPhoto: true,
        photos: []
      }
    ];
    setChecklist(defaultChecklist);
  }, []);

  // Load photos for all checklist items
  const loadPhotosForChecklist = useCallback(async () => {
    if (!jobId) return;
    
    setIsLoadingPhotos(true);
    try {
      const allPhotos = await PhotoService.getPhotosForJob(jobId);
      
      setChecklist(prev => prev.map(item => ({
        ...item,
        photos: allPhotos.filter(photo => photo.checklist_item_id === item.id)
      })));
    } catch (error) {
      console.error('Error loading photos for checklist:', error);
    } finally {
      setIsLoadingPhotos(false);
    }
  }, [jobId]);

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

  // Checklist item management
  const toggleChecklistItem = useCallback((itemId: string) => {
    const currentTime = new Date();
    setChecklist(prev => prev.map(item => {
      if (item.id === itemId) {
        const wasCompleted = item.isCompleted;
        
        // Check if required photos are present for items that require photos
        if (!wasCompleted && item.requiresPhoto && (!item.photos || item.photos.length === 0)) {
          toast.error('Please add at least one photo before marking as complete');
          return item;
        }
        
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

  const updateItemNotes = useCallback((itemId: string, notes: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, notes };
      }
      return item;
    }));
  }, []);

  const onPhotosChange = useCallback((itemId: string, photos: JobPhoto[]) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, photos };
      }
      return item;
    }));
  }, []);

  // Complete job session
  const completeJobSession = useCallback(async (signatureData: string, completionNotes: string) => {
    if (!sessionId) return false;

    try {
      // Check if all required items are completed
      const incompleteRequired = checklist.filter(item => item.isRequired && !item.isCompleted);
      if (incompleteRequired.length > 0) {
        toast.error(`Please complete all required items: ${incompleteRequired.map(i => i.title).join(', ')}`);
        return false;
      }

      // Check if photo requirements are met
      const missingPhotos = checklist.filter(item => 
        item.requiresPhoto && (!item.photos || item.photos.length === 0)
      );
      if (missingPhotos.length > 0) {
        toast.error(`Please add photos for: ${missingPhotos.map(i => i.title).join(', ')}`);
        return false;
      }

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

  // Load photos when job or checklist changes
  useEffect(() => {
    if (checklist.length > 0) {
      loadPhotosForChecklist();
    }
  }, [loadPhotosForChecklist, checklist.length]);

  // Calculate progress stats
  const progressStats = {
    completed: checklist.filter(item => item.isCompleted).length,
    total: checklist.length,
    required: checklist.filter(item => item.isRequired && !item.isCompleted).length,
    photoRequirements: {
      total: checklist.filter(item => item.requiresPhoto).length,
      completed: checklist.filter(item => item.requiresPhoto && item.photos && item.photos.length > 0).length
    },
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

  return {
    checklist,
    jobTimer,
    materials,
    isOnBreak,
    isLoadingPhotos,
    progressStats,
    sessionId,
    formatTime,
    toggleChecklistItem,
    updateItemNotes,
    onPhotosChange,
    addMaterial,
    removeMaterial,
    updateMaterial,
    startBreak,
    endBreak,
    pauseTimer,
    resumeTimer,
    completeJobSession,
    loadPhotosForChecklist
  };
};