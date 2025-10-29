import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export const useFieldOperations = (jobId: string) => {
  const [loading, setLoading] = useState(false);

  const logFieldOperation = async (operationType: string, metadata: any = {}) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('field_operation_logs')
        .insert({
          maintenance_request_id: jobId,
          technician_id: (await supabase.auth.getUser()).data.user?.id,
          operation_type: operationType,
          location_data: metadata.location || {},
          metadata
        });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error logging field operation:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const addMaterialUsage = async (materialData: {
    material_name: string;
    quantity_used: number;
    unit_cost?: number;
    supplier?: string;
    tracking_code?: string;
  }) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('materials_usage')
        .insert({
          maintenance_request_id: jobId,
          technician_id: (await supabase.auth.getUser()).data.user?.id,
          ...materialData
        });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error adding material usage:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createVoiceNote = async (voiceData: {
    audio_url: string;
    transcript?: string;
    transcription_confidence?: number;
    duration_seconds?: number;
    note_type?: string;
  }) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('voice_notes')
        .insert({
          maintenance_request_id: jobId,
          technician_id: (await supabase.auth.getUser()).data.user?.id,
          ...voiceData
        });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error creating voice note:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateJobStatus = async (newStatus: string) => {
    setLoading(true);
    try {
      const updates: any = { field_status: newStatus };
      
      if (newStatus === 'arrived') {
        updates.arrival_confirmed_at = new Date().toISOString();
      } else if (newStatus === 'in_progress') {
        updates.work_started_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('maintenance_requests')
        .update(updates)
        .eq('id', jobId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error updating job status:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const uploadJobPhoto = async (file: File, metadata: any = {}) => {
    setLoading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${jobId}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('job-photos')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('job-photos')
        .getPublicUrl(fileName);

      const { error: dbError } = await supabase
        .from('job_photos')
        .insert({
          maintenance_request_id: jobId,
          uploaded_by: (await supabase.auth.getUser()).data.user?.id,
          file_name: file.name,
          file_path: publicUrl,
          file_size: file.size,
          mime_type: file.type,
          metadata
        });

      if (dbError) throw dbError;
      return publicUrl;
    } catch (error) {
      console.error('Error uploading photo:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getFieldOperationLogs = async () => {
    try {
      const { data, error } = await supabase
        .from('field_operation_logs')
        .select('*')
        .eq('maintenance_request_id', jobId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching field operation logs:', error);
      return [];
    }
  };

  const getMaterialsUsage = async () => {
    try {
      const { data, error } = await supabase
        .from('materials_usage')
        .select('*')
        .eq('maintenance_request_id', jobId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching materials usage:', error);
      return [];
    }
  };

  const getVoiceNotes = async () => {
    try {
      const { data, error } = await supabase
        .from('voice_notes')
        .select('*')
        .eq('maintenance_request_id', jobId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching voice notes:', error);
      return [];
    }
  };

  const submitDigitalSignature = async (signatureData: string) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('maintenance_requests')
        .update({ 
          completion_signature: signatureData,
          field_status: 'completed'
        })
        .eq('id', jobId);

      if (error) throw error;

      // Log the completion operation
      await logFieldOperation('signature', {
        signature_captured: true,
        completion_timestamp: new Date().toISOString()
      });

      return true;
    } catch (error) {
      console.error('Error submitting signature:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    logFieldOperation,
    addMaterialUsage,
    createVoiceNote,
    updateJobStatus,
    uploadJobPhoto,
    getFieldOperationLogs,
    getMaterialsUsage,
    getVoiceNotes,
    submitDigitalSignature
  };
};