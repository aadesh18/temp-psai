-- Add RLS policies for virtual_name_tag_sessions
-- Enable RLS
ALTER TABLE virtual_name_tag_sessions ENABLE ROW LEVEL SECURITY;

-- Technicians can view their own sessions
CREATE POLICY "Technicians can view their sessions"
ON virtual_name_tag_sessions FOR SELECT
USING (technician_id = auth.uid());

-- Tenants can view sessions for their maintenance requests
CREATE POLICY "Tenants can view their sessions"
ON virtual_name_tag_sessions FOR SELECT
USING (tenant_profile_id IN (
  SELECT id FROM tenant_profiles WHERE user_id = auth.uid()
));

-- Tenants can update their own sessions (for verification)
CREATE POLICY "Tenants can update their sessions"
ON virtual_name_tag_sessions FOR UPDATE
USING (tenant_profile_id IN (
  SELECT id FROM tenant_profiles WHERE user_id = auth.uid()
));

-- Service role can manage all (for edge functions)
CREATE POLICY "Service role can manage all sessions"
ON virtual_name_tag_sessions FOR ALL
USING (true);

-- Add columns for location tracking and distance
ALTER TABLE virtual_name_tag_sessions
ADD COLUMN IF NOT EXISTS current_location JSONB,
ADD COLUMN IF NOT EXISTS distance_miles NUMERIC;

-- Enable real-time for virtual_name_tag_sessions
ALTER TABLE virtual_name_tag_sessions REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE virtual_name_tag_sessions;

-- Enable real-time for geofence_alerts
ALTER TABLE geofence_alerts REPLICA IDENTITY FULL;
DO $$ 
BEGIN 
  ALTER PUBLICATION supabase_realtime ADD TABLE geofence_alerts;
EXCEPTION 
  WHEN duplicate_object THEN NULL;
END $$;