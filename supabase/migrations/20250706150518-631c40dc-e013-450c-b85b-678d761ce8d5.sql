-- Create ETA updates table for tracking delay notifications
CREATE TABLE public.eta_updates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID NOT NULL,
  technician_id UUID NOT NULL,
  delay_reason TEXT NOT NULL,
  delay_minutes INTEGER NOT NULL DEFAULT 0,
  new_eta TIMESTAMP WITH TIME ZONE NOT NULL,
  message TEXT NOT NULL,
  stakeholders_notified INTEGER NOT NULL DEFAULT 0,
  schedule_impact JSONB DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.eta_updates ENABLE ROW LEVEL SECURITY;

-- Create policies for eta_updates
CREATE POLICY "Technicians can create ETA updates" 
ON public.eta_updates 
FOR INSERT 
WITH CHECK (technician_id = auth.uid());

CREATE POLICY "Technicians can view their ETA updates" 
ON public.eta_updates 
FOR SELECT 
USING (technician_id = auth.uid());

CREATE POLICY "Managers can view all ETA updates" 
ON public.eta_updates 
FOR SELECT 
USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Create trigger for updated_at
CREATE TRIGGER update_eta_updates_updated_at
BEFORE UPDATE ON public.eta_updates
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();