-- Create maintenance time entries table for maintenance team time tracking
CREATE TABLE public.maintenance_time_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_team_member_id UUID NOT NULL,  
  maintenance_request_id UUID DEFAULT NULL,
  entry_type TEXT NOT NULL CHECK (entry_type IN ('clock_in', 'clock_out', 'break_start', 'break_end', 'lunch_start', 'lunch_end')),
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  location_lat DECIMAL,
  location_lng DECIMAL,
  notes TEXT,
  break_type TEXT,
  break_duration_minutes INTEGER,
  shift_date DATE GENERATED ALWAYS AS (DATE(timestamp AT TIME ZONE 'UTC')) STORED,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on maintenance_time_entries
ALTER TABLE public.maintenance_time_entries ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for maintenance_time_entries
CREATE POLICY "Maintenance staff can manage their time entries"
ON public.maintenance_time_entries 
FOR ALL
USING (
  auth.uid() IS NOT NULL AND (
    -- User can access their own entries
    maintenance_team_member_id = auth.uid() OR 
    -- Supervisors and above can access all entries
    get_current_user_role() IN ('maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  )
)
WITH CHECK (
  auth.uid() IS NOT NULL AND (
    -- User can only create entries for themselves
    maintenance_team_member_id = auth.uid() OR 
    -- Supervisors and above can create entries for others
    get_current_user_role() IN ('maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  )
);

-- Create indexes for performance
CREATE INDEX idx_maintenance_time_entries_member_id ON public.maintenance_time_entries(maintenance_team_member_id);
CREATE INDEX idx_maintenance_time_entries_request_id ON public.maintenance_time_entries(maintenance_request_id);
CREATE INDEX idx_maintenance_time_entries_timestamp ON public.maintenance_time_entries(timestamp DESC);
CREATE INDEX idx_maintenance_time_entries_shift_date ON public.maintenance_time_entries(maintenance_team_member_id, shift_date);

-- Create trigger for updated_at
CREATE TRIGGER update_maintenance_time_entries_updated_at
BEFORE UPDATE ON public.maintenance_time_entries
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();