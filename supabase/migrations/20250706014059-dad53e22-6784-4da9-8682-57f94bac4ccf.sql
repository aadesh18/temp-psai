-- Phase 5: Database Schema Updates for Job Tracking
-- Add job acceptance and tracking timestamps to maintenance_requests
ALTER TABLE public.maintenance_requests 
ADD COLUMN IF NOT EXISTS accepted_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS en_route_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS arrived_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS estimated_arrival_time TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS total_travel_time_minutes INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS accepted_by UUID REFERENCES auth.users(id);

-- Create job_tracking table for detailed location history
CREATE TABLE IF NOT EXISTS public.job_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id UUID NOT NULL REFERENCES public.maintenance_requests(id) ON DELETE CASCADE,
  technician_id UUID NOT NULL REFERENCES auth.users(id),
  status TEXT NOT NULL DEFAULT 'pending',
  latitude NUMERIC,
  longitude NUMERIC,
  accuracy NUMERIC,
  speed NUMERIC,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  distance_to_property NUMERIC,
  estimated_arrival_time TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create index for efficient queries
CREATE INDEX IF NOT EXISTS idx_job_tracking_request_id ON public.job_tracking(maintenance_request_id);
CREATE INDEX IF NOT EXISTS idx_job_tracking_technician_id ON public.job_tracking(technician_id);
CREATE INDEX IF NOT EXISTS idx_job_tracking_timestamp ON public.job_tracking(timestamp);

-- Enable RLS on job_tracking
ALTER TABLE public.job_tracking ENABLE ROW LEVEL SECURITY;

-- RLS policies for job_tracking
CREATE POLICY "Technicians can manage their job tracking" ON public.job_tracking
  FOR ALL USING (technician_id = auth.uid());

CREATE POLICY "Managers can view all job tracking" ON public.job_tracking
  FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Create notifications table for real-time updates
CREATE TABLE IF NOT EXISTS public.job_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id UUID NOT NULL REFERENCES public.maintenance_requests(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES auth.users(id),
  notification_type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on job_notifications
ALTER TABLE public.job_notifications ENABLE ROW LEVEL SECURITY;

-- RLS policies for job_notifications
CREATE POLICY "Users can view their notifications" ON public.job_notifications
  FOR SELECT USING (recipient_id = auth.uid());

CREATE POLICY "System can create notifications" ON public.job_notifications
  FOR INSERT WITH CHECK (true);

-- Enable realtime for job tracking and notifications
ALTER TABLE public.job_tracking REPLICA IDENTITY FULL;
ALTER TABLE public.job_notifications REPLICA IDENTITY FULL;
ALTER TABLE public.maintenance_requests REPLICA IDENTITY FULL;