-- Create job_photos table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.job_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id UUID NOT NULL,
  checklist_item_id TEXT NULL,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  description TEXT,
  voice_note_url TEXT,
  voice_note_transcript TEXT,
  category TEXT NOT NULL DEFAULT 'general',
  sequence_number INTEGER NOT NULL DEFAULT 1,
  gps_coordinates JSONB,
  metadata JSONB DEFAULT '{}'::jsonb,
  uploaded_by UUID NOT NULL DEFAULT auth.uid(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.job_photos ENABLE ROW LEVEL SECURITY;

-- RLS Policies for job_photos
CREATE POLICY "Users can view their own uploaded photos" 
  ON public.job_photos 
  FOR SELECT 
  USING (uploaded_by = auth.uid());

CREATE POLICY "Users can insert their own photos" 
  ON public.job_photos 
  FOR INSERT 
  WITH CHECK (uploaded_by = auth.uid());

CREATE POLICY "Users can update their own photos" 
  ON public.job_photos 
  FOR UPDATE 
  USING (uploaded_by = auth.uid());

CREATE POLICY "Users can delete their own photos" 
  ON public.job_photos 
  FOR DELETE 
  USING (uploaded_by = auth.uid());

-- Storage policies for job-photos bucket
CREATE POLICY "Anyone can read job photos" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'job-photos');

CREATE POLICY "Users can upload their own job photos" 
  ON storage.objects 
  FOR INSERT 
  WITH CHECK (
    bucket_id = 'job-photos' 
    AND auth.uid() IS NOT NULL
  );

CREATE POLICY "Users can update their own job photos" 
  ON storage.objects 
  FOR UPDATE 
  USING (
    bucket_id = 'job-photos'
    AND auth.uid() = owner
  );

CREATE POLICY "Users can delete their own job photos" 
  ON storage.objects 
  FOR DELETE 
  USING (
    bucket_id = 'job-photos'
    AND auth.uid() = owner
  );