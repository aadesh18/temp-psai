-- Create emergency job alerts table
CREATE TABLE public.emergency_job_alerts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id),
  alert_type TEXT NOT NULL DEFAULT 'urgent', -- 'urgent' or 'emergency'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  acknowledged_at TIMESTAMP WITH TIME ZONE,
  acknowledged_by UUID REFERENCES public.profiles(id),
  escalated_at TIMESTAMP WITH TIME ZONE,
  resolved_at TIMESTAMP WITH TIME ZONE,
  notification_sent BOOLEAN DEFAULT false,
  sms_sent BOOLEAN DEFAULT false,
  push_sent BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Create job work sessions table
CREATE TABLE public.job_work_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id),
  technician_id UUID REFERENCES public.profiles(id),
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  time_spent_minutes INTEGER DEFAULT 0,
  photos JSONB DEFAULT '[]'::jsonb,
  notes JSONB DEFAULT '[]'::jsonb,
  materials_used JSONB DEFAULT '[]'::jsonb,
  progress_steps JSONB DEFAULT '[]'::jsonb,
  customer_signature TEXT,
  status TEXT DEFAULT 'in_progress', -- 'in_progress', 'completed', 'paused'
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on both tables
ALTER TABLE public.emergency_job_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_work_sessions ENABLE ROW LEVEL SECURITY;

-- RLS policies for emergency_job_alerts
CREATE POLICY "Technicians can view emergency alerts"
ON public.emergency_job_alerts
FOR SELECT
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Technicians can acknowledge alerts"
ON public.emergency_job_alerts
FOR UPDATE
USING (auth.uid() IS NOT NULL);

-- RLS policies for job_work_sessions
CREATE POLICY "Technicians can manage their work sessions"
ON public.job_work_sessions
FOR ALL
USING (technician_id = auth.uid());

CREATE POLICY "Managers can view all work sessions"
ON public.job_work_sessions
FOR SELECT
USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Create trigger to auto-detect emergency/urgent jobs
CREATE OR REPLACE FUNCTION create_emergency_alert()
RETURNS TRIGGER AS $$
BEGIN
  -- Create alert for urgent or emergency priority jobs
  IF NEW.priority IN ('urgent') OR NEW.category = 'emergency' THEN
    INSERT INTO public.emergency_job_alerts (
      maintenance_request_id,
      alert_type,
      metadata
    ) VALUES (
      NEW.id,
      CASE WHEN NEW.category = 'emergency' THEN 'emergency' ELSE 'urgent' END,
      jsonb_build_object(
        'property_id', NEW.property_id,
        'title', NEW.title,
        'priority', NEW.priority,
        'category', NEW.category
      )
    );
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_create_emergency_alert
  AFTER INSERT ON public.maintenance_requests
  FOR EACH ROW
  EXECUTE FUNCTION create_emergency_alert();

-- Add updated_at trigger for job_work_sessions
CREATE TRIGGER update_job_work_sessions_updated_at
  BEFORE UPDATE ON public.job_work_sessions
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();