export interface JobPhoto {
  id: string;
  maintenance_request_id: string;
  checklist_item_id?: string;
  file_path: string;
  file_name: string;
  file_size?: number;
  mime_type?: string;
  description?: string;
  voice_note_url?: string;
  voice_note_transcript?: string;
  category: 'before' | 'during' | 'after' | 'safety' | 'quality' | 'documentation' | 'cleanup' | 'general';
  sequence_number: number;
  gps_coordinates?: {
    latitude: number;
    longitude: number;
    accuracy?: number;
  };
  metadata?: Record<string, any>;
  uploaded_by: string;
  created_at: string;
  updated_at: string;
  // Client-side properties
  localUrl?: string;
  isUploading?: boolean;
  uploadProgress?: number;
}

export interface PhotoCaptureOptions {
  quality?: number;
  allowEditing?: boolean;
  resultType?: 'uri' | 'base64' | 'dataUrl';
  source?: 'camera' | 'photos' | 'prompt';
  correctOrientation?: boolean;
  width?: number;
  height?: number;
}

export interface PhotoUploadResult {
  success: boolean;
  photo?: JobPhoto;
  error?: string;
}

export interface VoiceNoteResult {
  success: boolean;
  audioUrl?: string;
  transcript?: string;
  error?: string;
}