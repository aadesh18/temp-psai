-- Add property type differentiation to properties table
ALTER TABLE public.properties 
ADD COLUMN property_type TEXT DEFAULT 'single_family' CHECK (property_type IN ('single_family', 'multi_family', 'townhome', 'condo')),
ADD COLUMN building_amenities JSONB DEFAULT '[]',
ADD COLUMN community_features JSONB DEFAULT '{}',
ADD COLUMN building_id UUID;

-- Create buildings table for multi-family properties
CREATE TABLE public.buildings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  property_manager_id UUID,
  total_units INTEGER DEFAULT 0,
  amenities JSONB DEFAULT '[]',
  building_rules JSONB DEFAULT '{}',
  emergency_contacts JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create amenity bookings table
CREATE TABLE public.amenity_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_profile_id UUID NOT NULL,
  property_id UUID NOT NULL,
  amenity_name TEXT NOT NULL,
  amenity_type TEXT NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  guest_count INTEGER DEFAULT 1,
  special_requests TEXT,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (tenant_profile_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE
);

-- Create package deliveries table
CREATE TABLE public.package_deliveries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_profile_id UUID NOT NULL,
  property_id UUID NOT NULL,
  tracking_number TEXT,
  carrier TEXT NOT NULL,
  sender_name TEXT,
  package_size TEXT,
  delivery_date DATE,
  delivery_time TIME,
  pickup_code TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'delivered', 'picked_up', 'returned')),
  delivery_location TEXT,
  notes TEXT,
  photos JSONB DEFAULT '[]',
  delivered_at TIMESTAMP WITH TIME ZONE,
  picked_up_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (tenant_profile_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE
);

-- Create visitor access codes table
CREATE TABLE public.visitor_access_codes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_profile_id UUID NOT NULL,
  property_id UUID NOT NULL,
  visitor_name TEXT NOT NULL,
  visitor_phone TEXT,
  access_code TEXT NOT NULL,
  valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
  valid_until TIMESTAMP WITH TIME ZONE NOT NULL,
  usage_limit INTEGER DEFAULT 1,
  times_used INTEGER DEFAULT 0,
  access_type TEXT DEFAULT 'temporary' CHECK (access_type IN ('temporary', 'recurring', 'one_time')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'expired', 'revoked', 'used')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  used_at TIMESTAMP WITH TIME ZONE,
  FOREIGN KEY (tenant_profile_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE
);

-- Create building announcements table
CREATE TABLE public.building_announcements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  building_id UUID,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  announcement_type TEXT DEFAULT 'general' CHECK (announcement_type IN ('general', 'emergency', 'maintenance', 'event', 'policy')),
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  target_audience TEXT DEFAULT 'all_tenants' CHECK (target_audience IN ('all_tenants', 'specific_units', 'floor_specific')),
  target_units JSONB DEFAULT '[]',
  posted_by UUID NOT NULL,
  scheduled_for TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  attachments JSONB DEFAULT '[]',
  read_receipts JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE,
  FOREIGN KEY (building_id) REFERENCES public.buildings(id) ON DELETE CASCADE
);

-- Create neighbor communications table
CREATE TABLE public.neighbor_communications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID NOT NULL,
  property_id UUID NOT NULL,
  building_id UUID,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  communication_type TEXT DEFAULT 'general' CHECK (communication_type IN ('general', 'complaint', 'suggestion', 'social', 'lost_found')),
  is_anonymous BOOLEAN DEFAULT false,
  target_floor INTEGER,
  target_building_section TEXT,
  responses_enabled BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'resolved', 'closed', 'hidden')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (sender_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE,
  FOREIGN KEY (building_id) REFERENCES public.buildings(id) ON DELETE CASCADE
);

-- Create neighbor communication responses table
CREATE TABLE public.neighbor_communication_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  communication_id UUID NOT NULL,
  responder_id UUID NOT NULL,
  content TEXT NOT NULL,
  is_anonymous BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (communication_id) REFERENCES public.neighbor_communications(id) ON DELETE CASCADE,
  FOREIGN KEY (responder_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE
);

-- Create utility monitoring table
CREATE TABLE public.utility_monitoring (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  tenant_profile_id UUID,
  utility_type TEXT NOT NULL CHECK (utility_type IN ('electricity', 'gas', 'water', 'sewer', 'trash', 'internet', 'cable')),
  provider_name TEXT,
  account_number TEXT,
  meter_reading DECIMAL(10,2),
  reading_date DATE,
  billing_cycle_start DATE,
  billing_cycle_end DATE,
  amount_due DECIMAL(10,2),
  due_date DATE,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'overdue', 'disputed')),
  auto_pay_enabled BOOLEAN DEFAULT false,
  usage_alerts_enabled BOOLEAN DEFAULT true,
  usage_threshold DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE,
  FOREIGN KEY (tenant_profile_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE
);

-- Create seasonal maintenance schedules table
CREATE TABLE public.seasonal_maintenance_schedules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  task_name TEXT NOT NULL,
  task_description TEXT,
  season TEXT NOT NULL CHECK (season IN ('spring', 'summer', 'fall', 'winter')),
  frequency TEXT DEFAULT 'yearly' CHECK (frequency IN ('yearly', 'bi_yearly', 'quarterly')),
  estimated_duration_hours INTEGER,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  category TEXT NOT NULL CHECK (category IN ('lawn_care', 'exterior', 'hvac', 'plumbing', 'electrical', 'general')),
  reminder_days_before INTEGER DEFAULT 30,
  auto_schedule BOOLEAN DEFAULT true,
  vendor_requirements JSONB DEFAULT '[]',
  estimated_cost DECIMAL(10,2),
  last_completed DATE,
  next_due_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE
);

-- Create home security integrations table
CREATE TABLE public.home_security_integrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  tenant_profile_id UUID,
  system_provider TEXT NOT NULL,
  system_type TEXT CHECK (system_type IN ('alarm', 'camera', 'smart_lock', 'doorbell', 'motion_sensor', 'glass_break')),
  device_name TEXT NOT NULL,
  device_id TEXT,
  location_description TEXT,
  installation_date DATE,
  warranty_expiry DATE,
  monitoring_enabled BOOLEAN DEFAULT true,
  alert_preferences JSONB DEFAULT '{}',
  last_status_check TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'maintenance', 'offline')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE,
  FOREIGN KEY (tenant_profile_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE
);

-- Create lawn care schedules table
CREATE TABLE public.lawn_care_schedules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  service_type TEXT NOT NULL CHECK (service_type IN ('mowing', 'edging', 'fertilizing', 'weed_control', 'aeration', 'seeding', 'leaf_removal', 'snow_removal')),
  frequency TEXT NOT NULL CHECK (frequency IN ('weekly', 'bi_weekly', 'monthly', 'seasonal', 'as_needed')),
  season_applicable TEXT[] DEFAULT ARRAY['spring', 'summer', 'fall'],
  estimated_cost DECIMAL(8,2),
  preferred_vendor_id UUID,
  auto_schedule BOOLEAN DEFAULT true,
  weather_dependent BOOLEAN DEFAULT true,
  next_service_date DATE,
  last_service_date DATE,
  special_instructions TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (property_id) REFERENCES public.properties(id) ON DELETE CASCADE
);

-- Enable RLS on all new tables
ALTER TABLE public.buildings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.amenity_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_deliveries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visitor_access_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.building_announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.neighbor_communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.neighbor_communication_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.utility_monitoring ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seasonal_maintenance_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.home_security_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lawn_care_schedules ENABLE ROW LEVEL SECURITY;

-- RLS Policies for buildings
CREATE POLICY "Property managers can manage buildings" ON public.buildings
  FOR ALL USING (
    property_manager_id = auth.uid() OR 
    get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for amenity_bookings  
CREATE POLICY "Tenants can manage their amenity bookings" ON public.amenity_bookings
  FOR ALL USING (
    tenant_profile_id IN (
      SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    ) OR get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for package_deliveries
CREATE POLICY "Tenants can view their packages" ON public.package_deliveries
  FOR SELECT USING (
    tenant_profile_id IN (
      SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    ) OR get_current_user_role() IN ('admin', 'manager')
  );

CREATE POLICY "Property managers can manage packages" ON public.package_deliveries
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

-- RLS Policies for visitor_access_codes
CREATE POLICY "Tenants can manage their visitor codes" ON public.visitor_access_codes
  FOR ALL USING (
    tenant_profile_id IN (
      SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    ) OR get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for building_announcements
CREATE POLICY "Property managers can create announcements" ON public.building_announcements
  FOR INSERT WITH CHECK (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Tenants can view announcements for their property" ON public.building_announcements
  FOR SELECT USING (
    property_id IN (
      SELECT tp.property_id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    ) OR get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for neighbor_communications
CREATE POLICY "Tenants can manage neighbor communications in their building" ON public.neighbor_communications
  FOR ALL USING (
    property_id IN (
      SELECT tp.property_id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    ) OR get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for neighbor_communication_responses
CREATE POLICY "Tenants can respond to neighbor communications" ON public.neighbor_communication_responses
  FOR ALL USING (
    responder_id IN (
      SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    ) OR get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for utility_monitoring
CREATE POLICY "Property owners can manage utility monitoring" ON public.utility_monitoring
  FOR ALL USING (
    (tenant_profile_id IN (
      SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    )) OR 
    user_has_property_access(property_id) OR 
    get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for seasonal_maintenance_schedules
CREATE POLICY "Property owners can manage seasonal schedules" ON public.seasonal_maintenance_schedules
  FOR ALL USING (
    user_has_property_access(property_id) OR 
    get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for home_security_integrations
CREATE POLICY "Property users can manage security integrations" ON public.home_security_integrations
  FOR ALL USING (
    (tenant_profile_id IN (
      SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    )) OR 
    user_has_property_access(property_id) OR 
    get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for lawn_care_schedules
CREATE POLICY "Property owners can manage lawn care" ON public.lawn_care_schedules
  FOR ALL USING (
    user_has_property_access(property_id) OR 
    get_current_user_role() IN ('admin', 'manager')
  );

-- Create indexes for performance
CREATE INDEX idx_amenity_bookings_tenant ON public.amenity_bookings(tenant_profile_id);
CREATE INDEX idx_amenity_bookings_property ON public.amenity_bookings(property_id);
CREATE INDEX idx_amenity_bookings_date ON public.amenity_bookings(booking_date);
CREATE INDEX idx_package_deliveries_tenant ON public.package_deliveries(tenant_profile_id);
CREATE INDEX idx_package_deliveries_status ON public.package_deliveries(status);
CREATE INDEX idx_visitor_access_codes_property ON public.visitor_access_codes(property_id);
CREATE INDEX idx_visitor_access_codes_validity ON public.visitor_access_codes(valid_from, valid_until);
CREATE INDEX idx_building_announcements_property ON public.building_announcements(property_id);
CREATE INDEX idx_neighbor_communications_property ON public.neighbor_communications(property_id);
CREATE INDEX idx_utility_monitoring_property ON public.utility_monitoring(property_id);
CREATE INDEX idx_seasonal_maintenance_next_due ON public.seasonal_maintenance_schedules(next_due_date);
CREATE INDEX idx_security_integrations_property ON public.home_security_integrations(property_id);
CREATE INDEX idx_lawn_care_next_service ON public.lawn_care_schedules(next_service_date);

-- Create triggers for updated_at
CREATE TRIGGER update_buildings_updated_at
  BEFORE UPDATE ON public.buildings
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_amenity_bookings_updated_at
  BEFORE UPDATE ON public.amenity_bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_package_deliveries_updated_at
  BEFORE UPDATE ON public.package_deliveries
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_building_announcements_updated_at
  BEFORE UPDATE ON public.building_announcements
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_neighbor_communications_updated_at
  BEFORE UPDATE ON public.neighbor_communications
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_utility_monitoring_updated_at
  BEFORE UPDATE ON public.utility_monitoring
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_seasonal_maintenance_updated_at
  BEFORE UPDATE ON public.seasonal_maintenance_schedules
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_security_integrations_updated_at
  BEFORE UPDATE ON public.home_security_integrations
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_lawn_care_schedules_updated_at
  BEFORE UPDATE ON public.lawn_care_schedules
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();