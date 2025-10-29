import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { supabase } from '@/integrations/supabase/client';
import { JobPhoto, PhotoCaptureOptions, PhotoUploadResult, VoiceNoteResult } from '@/types/photo';
import { toast } from 'sonner';

export class PhotoService {
  private static async requestPermissions() {
    try {
      const permissions = await Camera.requestPermissions();
      return permissions.camera === 'granted';
    } catch (error) {
      console.error('Error requesting camera permissions:', error);
      return false;
    }
  }

  static async capturePhoto(options: PhotoCaptureOptions = {}): Promise<Photo | null> {
    try {
      const isNative = typeof window !== 'undefined' && (Capacitor?.isNativePlatform?.() === true);
      const hasCameraPlugin = Capacitor?.isPluginAvailable?.('Camera') === true;

      // Detect iframe + mobile web environments where getUserMedia is blocked.
      const inIframe = typeof window !== 'undefined' ? (() => { try { return window.self !== window.top; } catch { return true; } })() : false;
      const isMobileWeb = !isNative && typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
      if (inIframe && isMobileWeb) {
        // Trigger direct file input immediately under the user gesture
        return this.fallbackFileCapture();
      }

      if (!hasCameraPlugin) {
        // Camera plugin not available, use file input fallback
        return this.fallbackFileCapture();
      }

      // Only request permissions on native platforms
      if (isNative) {
        const hasPermission = await this.requestPermissions();
        if (!hasPermission) {
          toast.error('Camera permission is required to take photos');
          return null;
        }
      }

      const photo = await Camera.getPhoto({
        quality: options.quality ?? 90,
        allowEditing: options.allowEditing ?? false,
        resultType: CameraResultType.Uri,
        // On web, Prompt lets users choose Camera or Library; on native we default to Camera
        source: options.source === 'photos'
          ? CameraSource.Photos
          : (isNative ? CameraSource.Camera : CameraSource.Prompt),
        correctOrientation: options.correctOrientation !== false,
        width: options.width,
        height: options.height,
      });

      return photo;
    } catch (error: any) {
      console.error('Error capturing photo:', error);
      // If user explicitly canceled, just return null silently
      if (error?.message && error.message.toLowerCase().includes('cancel')) {
        return null;
      }
      // Otherwise, fall back to file input
      return this.fallbackFileCapture();
    }
  }

  private static async fallbackFileCapture(): Promise<Photo | null> {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.capture = 'environment';
      
      input.onchange = (event) => {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
          resolve({
            webPath: reader.result as string,
            format: file.type.split('/')[1] as any,
            saved: false,
          });
          };
          reader.readAsDataURL(file);
        } else {
          resolve(null);
        }
      };
      
      input.oncancel = () => resolve(null);
      input.click();
    });
  }

  static async uploadPhoto(
    photo: Photo,
    maintenanceRequestId: string,
    checklistItemId?: string,
    category: JobPhoto['category'] = 'general'
  ): Promise<PhotoUploadResult> {
    try {
      // Get current location
      const location = await this.getCurrentLocation();
      
      // Convert photo to blob
      const response = await fetch(photo.webPath!);
      const blob = await response.blob();
      
      // Generate unique filename
      const timestamp = new Date().getTime();
      const extension = photo.format || 'jpg';
      const fileName = `${maintenanceRequestId}_${checklistItemId || 'general'}_${timestamp}.${extension}`;
      const filePath = `${maintenanceRequestId}/${fileName}`;
      
      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('job-photos')
        .upload(filePath, blob, {
          contentType: blob.type,
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        throw uploadError;
      }

      // Save metadata to database
      const { data: photoData, error: dbError } = await supabase
        .from('job_photos')
        .insert({
          maintenance_request_id: maintenanceRequestId,
          checklist_item_id: checklistItemId,
          file_path: uploadData.path,
          file_name: fileName,
          file_size: blob.size,
          mime_type: blob.type,
          category,
          sequence_number: 1, // Will be updated based on existing photos
          gps_coordinates: location ? {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            accuracy: location.coords.accuracy
          } : null,
          uploaded_by: (await supabase.auth.getUser()).data.user?.id
        })
        .select()
        .single();

      if (dbError) {
        throw dbError;
      }

      return {
        success: true,
        photo: photoData as JobPhoto
      };
    } catch (error) {
      console.error('Error uploading photo:', error);
      return {
        success: false,
        error: error.message || 'Failed to upload photo'
      };
    }
  }

  static async updatePhotoDescription(
    photoId: string,
    description: string,
    voiceNoteUrl?: string,
    voiceTranscript?: string
  ): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('job_photos')
        .update({
          description,
          voice_note_url: voiceNoteUrl,
          voice_note_transcript: voiceTranscript,
          updated_at: new Date().toISOString()
        })
        .eq('id', photoId);

      if (error) {
        throw error;
      }

      return true;
    } catch (error) {
      console.error('Error updating photo description:', error);
      return false;
    }
  }

  static async deletePhoto(photoId: string): Promise<boolean> {
    try {
      // Get photo data first
      const { data: photo, error: fetchError } = await supabase
        .from('job_photos')
        .select('file_path')
        .eq('id', photoId)
        .single();

      if (fetchError) {
        throw fetchError;
      }

      // Delete from storage
      const { error: storageError } = await supabase.storage
        .from('job-photos')
        .remove([photo.file_path]);

      if (storageError) {
        console.warn('Error deleting from storage:', storageError);
      }

      // Delete from database
      const { error: dbError } = await supabase
        .from('job_photos')
        .delete()
        .eq('id', photoId);

      if (dbError) {
        throw dbError;
      }

      return true;
    } catch (error) {
      console.error('Error deleting photo:', error);
      return false;
    }
  }

  static async getPhotosForJob(maintenanceRequestId: string): Promise<JobPhoto[]> {
    try {
      const { data, error } = await supabase
        .from('job_photos')
        .select('*')
        .eq('maintenance_request_id', maintenanceRequestId)
        .order('sequence_number', { ascending: true })
        .order('created_at', { ascending: true });

      if (error) {
        throw error;
      }

      return data as JobPhoto[];
    } catch (error) {
      console.error('Error fetching job photos:', error);
      return [];
    }
  }

  static async getPhotosForChecklistItem(
    maintenanceRequestId: string,
    checklistItemId: string
  ): Promise<JobPhoto[]> {
    try {
      const { data, error } = await supabase
        .from('job_photos')
        .select('*')
        .eq('maintenance_request_id', maintenanceRequestId)
        .eq('checklist_item_id', checklistItemId)
        .order('sequence_number', { ascending: true })
        .order('created_at', { ascending: true });

      if (error) {
        throw error;
      }

      return data as JobPhoto[];
    } catch (error) {
      console.error('Error fetching checklist item photos:', error);
      return [];
    }
  }

  static getPhotoUrl(filePath: string): string {
    const { data } = supabase.storage
      .from('job-photos')
      .getPublicUrl(filePath);
    
    return data.publicUrl;
  }

  private static async getCurrentLocation(): Promise<GeolocationPosition | null> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => {
          console.warn('Error getting location:', error);
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 60000
        }
      );
    });
  }

  static async recordVoiceNote(): Promise<VoiceNoteResult> {
    try {
      // Check if MediaRecorder is supported
      if (!navigator.mediaDevices || !MediaRecorder) {
        throw new Error('Voice recording not supported');
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      return new Promise((resolve) => {
        mediaRecorder.ondataavailable = (event) => {
          chunks.push(event.data);
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(chunks, { type: 'audio/webm' });
          const audioUrl = URL.createObjectURL(audioBlob);
          
          try {
            // Convert to base64 for transcription
            const reader = new FileReader();
            reader.onload = async () => {
              const base64Audio = (reader.result as string).split(',')[1];
              
              // Call transcription service
              const transcript = await this.transcribeVoiceNote(base64Audio);
              
              resolve({
                success: true,
                audioUrl,
                transcript
              });
            };
            reader.readAsDataURL(audioBlob);
          } catch (error) {
            resolve({
              success: true,
              audioUrl,
              transcript: undefined
            });
          }
          
          // Stop all tracks
          stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.onerror = () => {
          resolve({
            success: false,
            error: 'Recording failed'
          });
          stream.getTracks().forEach(track => track.stop());
        };

        // Start recording
        mediaRecorder.start();

        // Auto-stop after 30 seconds
        setTimeout(() => {
          if (mediaRecorder.state === 'recording') {
            mediaRecorder.stop();
          }
        }, 30000);

        // Return the recorder so caller can stop it
        (resolve as any).recorder = mediaRecorder;
      });
    } catch (error) {
      console.error('Error recording voice note:', error);
      return {
        success: false,
        error: error.message || 'Failed to record voice note'
      };
    }
  }

  private static async transcribeVoiceNote(base64Audio: string): Promise<string | undefined> {
    try {
      const { data, error } = await supabase.functions.invoke('transcribe-voice-note', {
        body: { audio: base64Audio }
      });

      if (error) {
        throw error;
      }

      return data?.text;
    } catch (error) {
      console.error('Error transcribing voice note:', error);
      return undefined;
    }
  }
}