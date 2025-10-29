-- Add property type differentiation to properties table
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'property_type') THEN
    ALTER TABLE public.properties 
    ADD COLUMN property_type TEXT DEFAULT 'single_family' CHECK (property_type IN ('single_family', 'multi_family', 'townhome', 'condo')),
    ADD COLUMN building_amenities JSONB DEFAULT '[]',
    ADD COLUMN community_features JSONB DEFAULT '{}',
    ADD COLUMN building_id UUID;
  END IF;
END $$;

-- Create buildings table for multi-family properties
CREATE TABLE IF NOT EXISTS public.buildings (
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

-- Create package deliveries table
CREATE TABLE IF NOT EXISTS public.package_deliveries (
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
CREATE TABLE IF NOT EXISTS public.visitor_access_codes (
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
CREATE TABLE IF NOT EXISTS public.building_announcements (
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
CREATE TABLE IF NOT EXISTS public.neighbor_communications (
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
CREATE TABLE IF NOT EXISTS public.neighbor_communication_responses (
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
CREATE TABLE IF NOT EXISTS public.utility_monitoring (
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
CREATE TABLE IF NOT EXISTS public.seasonal_maintenance_schedules (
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
CREATE TABLE IF NOT EXISTS public.home_security_integrations (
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
CREATE TABLE IF NOT EXISTS public.lawn_care_schedules (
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