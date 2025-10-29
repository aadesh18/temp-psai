-- Create technician locations tracking table
CREATE TABLE public.technician_locations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  technician_id UUID NOT NULL,
  maintenance_request_id UUID,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  accuracy DECIMAL(8, 2),
  speed DECIMAL(8, 2),
  bearing DECIMAL(8, 2),
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (maintenance_request_id) REFERENCES public.maintenance_requests(id) ON DELETE CASCADE
);

-- Create technician ETAs table
CREATE TABLE public.technician_etas (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  technician_id UUID NOT NULL,
  maintenance_request_id UUID NOT NULL,
  estimated_arrival TIMESTAMP WITH TIME ZONE NOT NULL,
  distance_miles DECIMAL(8, 2),
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(technician_id, maintenance_request_id),
  FOREIGN KEY (maintenance_request_id) REFERENCES public.maintenance_requests(id) ON DELETE CASCADE
);

-- Create geofence alerts table
CREATE TABLE public.geofence_alerts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  technician_id UUID NOT NULL,
  maintenance_request_id UUID NOT NULL,
  alert_type TEXT NOT NULL CHECK (alert_type IN ('arrival', 'departure', 'proximity')),
  distance_miles DECIMAL(8, 2),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (maintenance_request_id) REFERENCES public.maintenance_requests(id) ON DELETE CASCADE
);

-- Create virtual name tag sessions table
CREATE TABLE public.virtual_name_tag_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  technician_id UUID NOT NULL,
  maintenance_request_id UUID NOT NULL,
  tenant_profile_id UUID NOT NULL,
  session_token TEXT NOT NULL UNIQUE,
  verification_code TEXT NOT NULL,
  technician_photo_url TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  verification_timestamp TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (maintenance_request_id) REFERENCES public.maintenance_requests(id) ON DELETE CASCADE,
  FOREIGN KEY (tenant_profile_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE
);

-- Enable RLS
ALTER TABLE public.technician_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technician_etas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.geofence_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.virtual_name_tag_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for technician_locations
CREATE POLICY "Technicians can manage their locations" ON public.technician_locations
  FOR ALL USING (technician_id = auth.uid());

CREATE POLICY "Tenants can view technician locations for their requests" ON public.technician_locations
  FOR SELECT USING (
    maintenance_request_id IN (
      SELECT mr.id FROM maintenance_requests mr 
      JOIN tenant_profiles tp ON mr.tenant_profile_id = tp.id 
      WHERE tp.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all technician locations" ON public.technician_locations
  FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- RLS Policies for technician_etas
CREATE POLICY "Technicians can view their ETAs" ON public.technician_etas
  FOR SELECT USING (technician_id = auth.uid());

CREATE POLICY "Tenants can view ETAs for their requests" ON public.technician_etas
  FOR SELECT USING (
    maintenance_request_id IN (
      SELECT mr.id FROM maintenance_requests mr 
      JOIN tenant_profiles tp ON mr.tenant_profile_id = tp.id 
      WHERE tp.user_id = auth.uid()
    )
  );

CREATE POLICY "System can manage ETAs" ON public.technician_etas
  FOR ALL USING (true);

-- RLS Policies for geofence_alerts
CREATE POLICY "Technicians can view their alerts" ON public.geofence_alerts
  FOR SELECT USING (technician_id = auth.uid());

CREATE POLICY "Tenants can view alerts for their requests" ON public.geofence_alerts
  FOR SELECT USING (
    maintenance_request_id IN (
      SELECT mr.id FROM maintenance_requests mr 
      JOIN tenant_profiles tp ON mr.tenant_profile_id = tp.id 
      WHERE tp.user_id = auth.uid()
    )
  );

CREATE POLICY "System can create alerts" ON public.geofence_alerts
  FOR INSERT WITH CHECK (true);

-- RLS Policies for virtual_name_tag_sessions
CREATE POLICY "Technicians can manage their sessions" ON public.virtual_name_tag_sessions
  FOR ALL USING (technician_id = auth.uid());

CREATE POLICY "Tenants can view sessions for their requests" ON public.virtual_name_tag_sessions
  FOR SELECT USING (tenant_profile_id IN (
    SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
  ));

CREATE POLICY "System can create sessions" ON public.virtual_name_tag_sessions
  FOR INSERT WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX idx_technician_locations_technician_active ON public.technician_locations(technician_id, is_active, timestamp DESC);
CREATE INDEX idx_technician_locations_request ON public.technician_locations(maintenance_request_id, timestamp DESC);
CREATE INDEX idx_technician_etas_request ON public.technician_etas(maintenance_request_id);
CREATE INDEX idx_geofence_alerts_request ON public.geofence_alerts(maintenance_request_id, created_at DESC);
CREATE INDEX idx_virtual_name_tag_sessions_token ON public.virtual_name_tag_sessions(session_token);
CREATE INDEX idx_virtual_name_tag_sessions_expires ON public.virtual_name_tag_sessions(expires_at);