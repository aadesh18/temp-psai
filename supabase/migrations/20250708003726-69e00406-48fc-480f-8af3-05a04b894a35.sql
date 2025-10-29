-- Complete Phase 1 Dispatch Integration Database Schema

-- Create vendor_clients table for non-PropertyShield customers
CREATE TABLE IF NOT EXISTS public.vendor_clients (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendorshield_company_id UUID REFERENCES public.vendorshield_companies(id),
  client_name TEXT NOT NULL,
  client_type TEXT DEFAULT 'direct',
  contact_info JSONB DEFAULT '{}',
  service_addresses JSONB[] DEFAULT '{}',
  billing_info JSONB DEFAULT '{}',
  preferred_communication JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Extend maintenance_requests for multi-client context
ALTER TABLE public.maintenance_requests 
ADD COLUMN IF NOT EXISTS client_type TEXT DEFAULT 'propertyshield',
ADD COLUMN IF NOT EXISTS assigned_vendor_company_id UUID REFERENCES public.vendorshield_companies(id),
ADD COLUMN IF NOT EXISTS client_context JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS vendor_client_id UUID REFERENCES public.vendor_clients(id);

-- Create dispatch_metrics table for real-time dashboard metrics
CREATE TABLE IF NOT EXISTS public.dispatch_metrics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendorshield_company_id UUID NOT NULL REFERENCES public.vendorshield_companies(id),
  metric_date DATE NOT NULL DEFAULT CURRENT_DATE,
  active_jobs INTEGER DEFAULT 0,
  available_technicians INTEGER DEFAULT 0,
  avg_response_time_minutes NUMERIC DEFAULT 0,
  completion_rate NUMERIC DEFAULT 0,
  propertyshield_jobs INTEGER DEFAULT 0,
  company_jobs INTEGER DEFAULT 0,
  emergency_jobs INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(vendorshield_company_id, metric_date)
);

-- Create technician_availability table for real-time status tracking
CREATE TABLE IF NOT EXISTS public.technician_availability (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  technician_id UUID NOT NULL REFERENCES public.profiles(id),
  vendorshield_company_id UUID NOT NULL REFERENCES public.vendorshield_companies(id),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'busy', 'on_break', 'offline', 'en_route')),
  current_location JSONB DEFAULT '{}',
  last_location_update TIMESTAMP WITH TIME ZONE DEFAULT now(),
  current_job_id UUID REFERENCES public.maintenance_requests(id),
  shift_start TIMESTAMP WITH TIME ZONE,
  shift_end TIMESTAMP WITH TIME ZONE,
  skills JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(technician_id, vendorshield_company_id)
);

-- Insert sample vendorshield company if not exists
INSERT INTO public.vendorshield_companies (id, company_name, subscription_status, subscription_tier, onboarding_completed)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Premium Property Services',
  'active',
  'professional',
  true
) ON CONFLICT (id) DO NOTHING;

-- Insert sample vendor clients
INSERT INTO public.vendor_clients (id, vendorshield_company_id, client_name, client_type, contact_info, service_addresses) VALUES
('c1d2e3f4-a5b6-7890-cdef-123456789abc', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Sunset Apartments Complex', 'direct', 
 '{"primary_contact": "Sarah Johnson", "phone": "(555) 123-4567", "email": "sarah@sunsetapts.com"}',
 ARRAY['{"address": "1234 Sunset Blvd, Los Angeles, CA", "units": 150, "building_type": "apartment"}']),
('d2e3f4a5-b6c7-8901-def2-234567890bcd', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Downtown Office Plaza', 'direct',
 '{"primary_contact": "Mike Rodriguez", "phone": "(555) 234-5678", "email": "facilities@downtownplaza.com"}',
 ARRAY['{"address": "567 Business St, Los Angeles, CA", "floors": 12, "building_type": "commercial"}']),
('e3f4a5b6-c7d8-9012-ef34-345678901cde', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Riverside Shopping Center', 'direct',
 '{"primary_contact": "Lisa Chen", "phone": "(555) 345-6789", "email": "maintenance@riversideshop.com"}',
 ARRAY['{"address": "890 River Ave, Los Angeles, CA", "stores": 45, "building_type": "retail"}'])
ON CONFLICT (id) DO NOTHING;

-- Insert sample PropertyShield maintenance requests flowing to VendorShield
INSERT INTO public.maintenance_requests (
  id, title, description, priority, status, client_type, assigned_vendor_company_id, 
  client_context, property_id, type, category
) VALUES
('ps001-uuid-propertyshield-001', 'HVAC System Emergency - Unit 245', 
 'Tenant reports no heating in unit 245. Temperature dropping, urgent repair needed.', 
 'urgent', 'pending', 'propertyshield', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
 '{"source": "PropertyShield AI", "property_manager": "Jennifer Walsh", "tenant_contact": "(555) 111-2222"}',
 'prop-001-residential-complex', 'hvac', 'emergency'),
('ps002-uuid-propertyshield-002', 'Plumbing Leak - Kitchen Sink', 
 'Water leak under kitchen sink in unit 156. PropertyShield predictive maintenance detected issue.', 
 'high', 'pending', 'propertyshield', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
 '{"source": "PropertyShield AI", "property_manager": "Jennifer Walsh", "detection_method": "IoT sensor alert"}',
 'prop-001-residential-complex', 'plumbing', 'maintenance'),
('vs001-uuid-direct-client-001', 'Elevator Maintenance - Building A', 
 'Scheduled quarterly maintenance for elevator system in Building A.', 
 'medium', 'pending', 'direct', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
 '{"source": "Direct Client", "scheduled_maintenance": true}',
 NULL, 'elevator', 'maintenance')
ON CONFLICT (id) DO NOTHING;

-- Insert sample dispatch assignments
INSERT INTO public.dispatch_assignments (
  maintenance_request_id, assigned_by, assigned_to, assignment_method, assignment_metadata
) VALUES
('ps001-uuid-propertyshield-001', 'admin-user-uuid-1234567890', 'tech-user-uuid-john-smith',
 'ai_recommended', '{"distance_miles": 2.3, "skill_match": 0.95, "estimated_travel_time": 15, "assignment_reason": "HVAC specialist with emergency certification"}'),
('vs001-uuid-direct-client-001', 'admin-user-uuid-1234567890', 'tech-user-uuid-jane-doe',
 'manual', '{"distance_miles": 5.1, "skill_match": 0.88, "estimated_travel_time": 22, "assignment_reason": "Available technician with elevator experience"}')
ON CONFLICT (maintenance_request_id) DO NOTHING;

-- Insert current dispatch metrics
INSERT INTO public.dispatch_metrics (
  vendorshield_company_id, active_jobs, available_technicians, avg_response_time_minutes, 
  completion_rate, propertyshield_jobs, company_jobs, emergency_jobs
) VALUES
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 8, 5, 23, 94.5, 5, 3, 1)
ON CONFLICT (vendorshield_company_id, metric_date) DO UPDATE SET
  active_jobs = EXCLUDED.active_jobs,
  available_technicians = EXCLUDED.available_technicians,
  avg_response_time_minutes = EXCLUDED.avg_response_time_minutes,
  completion_rate = EXCLUDED.completion_rate,
  propertyshield_jobs = EXCLUDED.propertyshield_jobs,
  company_jobs = EXCLUDED.company_jobs,
  emergency_jobs = EXCLUDED.emergency_jobs,
  updated_at = now();

-- Insert sample technician availability
INSERT INTO public.technician_availability (
  technician_id, vendorshield_company_id, status, current_location, skills
) VALUES
('tech-user-uuid-john-smith', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'en_route',
 '{"lat": 34.0522, "lng": -118.2437, "address": "En route to Sunset Apartments"}',
 '["hvac", "electrical", "emergency_response"]'),
('tech-user-uuid-jane-doe', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'available',
 '{"lat": 34.0522, "lng": -118.2437, "address": "Downtown Service Center"}',
 '["plumbing", "elevator", "general_maintenance"]'),
('tech-user-uuid-mike-wilson', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'busy',
 '{"lat": 34.0522, "lng": -118.2437, "address": "Riverside Shopping Center"}',
 '["electrical", "lighting", "security_systems"]')
ON CONFLICT (technician_id, vendorshield_company_id) DO UPDATE SET
  status = EXCLUDED.status,
  current_location = EXCLUDED.current_location,
  skills = EXCLUDED.skills,
  updated_at = now();

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_vendor_clients_company_id ON public.vendor_clients(vendorshield_company_id);
CREATE INDEX IF NOT EXISTS idx_vendor_clients_active ON public.vendor_clients(is_active);
CREATE INDEX IF NOT EXISTS idx_maintenance_requests_client_type ON public.maintenance_requests(client_type);
CREATE INDEX IF NOT EXISTS idx_maintenance_requests_vendor_company ON public.maintenance_requests(assigned_vendor_company_id);
CREATE INDEX IF NOT EXISTS idx_dispatch_metrics_company_date ON public.dispatch_metrics(vendorshield_company_id, metric_date);
CREATE INDEX IF NOT EXISTS idx_technician_availability_company ON public.technician_availability(vendorshield_company_id);
CREATE INDEX IF NOT EXISTS idx_technician_availability_status ON public.technician_availability(status);

-- Enable RLS on new tables
ALTER TABLE public.vendor_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dispatch_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technician_availability ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendor_clients
CREATE POLICY "VendorShield company members can view their clients"
ON public.vendor_clients FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.vendorshield_profiles vp
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = vendor_clients.vendorshield_company_id
  )
);

CREATE POLICY "VendorShield admins can manage clients"
ON public.vendor_clients FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.vendorshield_profiles vp
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = vendor_clients.vendorshield_company_id
    AND vp.role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.vendorshield_profiles vp
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = vendor_clients.vendorshield_company_id
    AND vp.role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  )
);

-- RLS Policies for dispatch_metrics
CREATE POLICY "VendorShield company members can view their metrics"
ON public.dispatch_metrics FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.vendorshield_profiles vp
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = dispatch_metrics.vendorshield_company_id
  )
);

CREATE POLICY "System can update dispatch metrics"
ON public.dispatch_metrics FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- RLS Policies for technician_availability
CREATE POLICY "VendorShield company members can view technician availability"
ON public.technician_availability FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.vendorshield_profiles vp
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = technician_availability.vendorshield_company_id
  )
);

CREATE POLICY "Technicians can update their availability"
ON public.technician_availability FOR UPDATE
TO authenticated
USING (technician_id = auth.uid())
WITH CHECK (technician_id = auth.uid());

CREATE POLICY "VendorShield coordinators can manage technician availability"
ON public.technician_availability FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.vendorshield_profiles vp
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = technician_availability.vendorshield_company_id
    AND vp.role IN ('vendorshield_company_admin', 'vendorshield_coordinator', 'vendorshield_company_manager')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.vendorshield_profiles vp
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = technician_availability.vendorshield_company_id
    AND vp.role IN ('vendorshield_company_admin', 'vendorshield_coordinator', 'vendorshield_company_manager')
  )
);

-- Updated triggers for timestamps
CREATE TRIGGER update_vendor_clients_updated_at
  BEFORE UPDATE ON public.vendor_clients
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_dispatch_metrics_updated_at
  BEFORE UPDATE ON public.dispatch_metrics
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_technician_availability_updated_at
  BEFORE UPDATE ON public.technician_availability
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();