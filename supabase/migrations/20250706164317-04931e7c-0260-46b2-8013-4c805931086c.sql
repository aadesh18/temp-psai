-- Create storage bucket for job photos
INSERT INTO storage.buckets (id, name, public) VALUES ('job-photos', 'job-photos', false);

-- Create policies for job photos bucket
CREATE POLICY "Technicians can upload job photos" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'job-photos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Technicians can view job photos" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'job-photos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Technicians can update job photos" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'job-photos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Technicians can delete job photos" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'job-photos' AND auth.uid() IS NOT NULL);

-- Create job_photos table for metadata
CREATE TABLE public.job_photos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id) ON DELETE CASCADE,
  checklist_item_id TEXT,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  description TEXT,
  voice_note_url TEXT,
  voice_note_transcript TEXT,
  category TEXT DEFAULT 'general',
  sequence_number INTEGER DEFAULT 1,
  gps_coordinates JSONB,
  metadata JSONB DEFAULT '{}',
  uploaded_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on job_photos
ALTER TABLE public.job_photos ENABLE ROW LEVEL SECURITY;

-- Create policies for job_photos
CREATE POLICY "Technicians can view job photos" 
ON public.job_photos 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Technicians can create job photos" 
ON public.job_photos 
FOR INSERT 
WITH CHECK (uploaded_by = auth.uid());

CREATE POLICY "Technicians can update their job photos" 
ON public.job_photos 
FOR UPDATE 
USING (uploaded_by = auth.uid());

CREATE POLICY "Technicians can delete their job photos" 
ON public.job_photos 
FOR DELETE 
USING (uploaded_by = auth.uid());

-- Create trigger for updated_at
CREATE TRIGGER update_job_photos_updated_at
BEFORE UPDATE ON public.job_photos
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();