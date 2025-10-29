-- White-Label Tenant Engagement App Database Schema (Fixed Column References)

-- Property Management Companies table
CREATE TABLE IF NOT EXISTS public.property_management_companies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  company_email TEXT,
  subscription_tier TEXT DEFAULT 'basic' CHECK (subscription_tier IN ('basic', 'premium', 'enterprise')),
  tenant_app_branding JSONB DEFAULT '{}',
  feature_config JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Tenant App Configurations
CREATE TABLE IF NOT EXISTS public.tenant_app_configs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  pm_company_id UUID REFERENCES public.property_management_companies(id),
  property_type TEXT DEFAULT 'multi_family' CHECK (property_type IN ('multi_family', 'single_family', 'commercial')),
  app_name TEXT DEFAULT 'PropertyShield Tenant',
  primary_color TEXT DEFAULT '#dc2626',
  secondary_color TEXT DEFAULT '#000000',
  logo_url TEXT,
  enabled_features JSONB DEFAULT '["maintenance_requests", "communication", "tracking"]',
  custom_branding JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enhanced Tenant Profiles
CREATE TABLE IF NOT EXISTS public.tenant_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  pm_company_id UUID REFERENCES public.property_management_companies(id),
  property_id UUID REFERENCES public.properties(id),
  unit_number TEXT,
  lease_start_date DATE,
  lease_end_date DATE,
  emergency_contacts JSONB DEFAULT '[]',
  preferences JSONB DEFAULT '{}',
  tenant_code TEXT UNIQUE, -- for property-specific authentication
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, property_id)
);

-- Technician Live Tracking for Tenant Visibility
CREATE TABLE IF NOT EXISTS public.tenant_technician_tracking (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id),
  technician_id UUID REFERENCES auth.users(id),
  vendor_company_id UUID REFERENCES public.vendorshield_companies(id),
  current_location JSONB DEFAULT '{}',
  estimated_arrival TIMESTAMP WITH TIME ZONE,
  arrival_notification_sent BOOLEAN DEFAULT false,
  is_visible_to_tenant BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'assigned' CHECK (status IN ('assigned', 'en_route', 'arrived', 'in_progress', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Tenant Request Flow Enhancement (extends existing maintenance_requests)
ALTER TABLE public.maintenance_requests 
ADD COLUMN IF NOT EXISTS tenant_profile_id UUID REFERENCES public.tenant_profiles(id),
ADD COLUMN IF NOT EXISTS request_source TEXT DEFAULT 'tenant_app',
ADD COLUMN IF NOT EXISTS tenant_rating INTEGER CHECK (tenant_rating >= 1 AND tenant_rating <= 5),
ADD COLUMN IF NOT EXISTS tenant_feedback TEXT,
ADD COLUMN IF NOT EXISTS completion_photos JSONB DEFAULT '[]';

-- Tenant Communications
CREATE TABLE IF NOT EXISTS public.tenant_communications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_profile_id UUID REFERENCES public.tenant_profiles(id),
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id),
  sender_type TEXT NOT NULL CHECK (sender_type IN ('tenant', 'property_manager', 'technician')),
  sender_id UUID REFERENCES auth.users(id),
  message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'photo', 'video', 'voice', 'location')),
  content TEXT,
  media_url TEXT,
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Amenity Bookings (for multi-family properties)
CREATE TABLE IF NOT EXISTS public.amenity_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_profile_id UUID REFERENCES public.tenant_profiles(id),
  property_id UUID REFERENCES public.properties(id),
  amenity_type TEXT NOT NULL, -- 'gym', 'pool', 'conference_room', 'parking'
  amenity_name TEXT NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  guest_count INTEGER DEFAULT 1,
  special_requests TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Insert sample data
INSERT INTO public.property_management_companies (
  id, company_name, subscription_tier, tenant_app_branding, feature_config
) VALUES 
(
  '550e8400-e29b-41d4-a716-446655440000',
  'Sunset Property Group',
  'premium',
  '{"app_name": "Sunset Living", "primary_color": "#f59e0b", "secondary_color": "#1f2937", "logo_url": "/logos/sunset-logo.png"}',
  '{"amenity_booking": true, "ar_troubleshooting": true, "community_features": true}'
),
(
  '550e8400-e29b-41d4-a716-446655440001', 
  'Metro Residential Management',
  'basic',
  '{"app_name": "Metro Tenant", "primary_color": "#3b82f6", "secondary_color": "#111827"}',
  '{"amenity_booking": false, "ar_troubleshooting": false, "community_features": false}'
) ON CONFLICT (id) DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_tenant_profiles_user_id ON public.tenant_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_tenant_profiles_property_id ON public.tenant_profiles(property_id);
CREATE INDEX IF NOT EXISTS idx_tenant_profiles_tenant_code ON public.tenant_profiles(tenant_code);
CREATE INDEX IF NOT EXISTS idx_tenant_communications_tenant_id ON public.tenant_communications(tenant_profile_id);
CREATE INDEX IF NOT EXISTS idx_tenant_communications_request_id ON public.tenant_communications(maintenance_request_id);
CREATE INDEX IF NOT EXISTS idx_amenity_bookings_tenant_id ON public.amenity_bookings(tenant_profile_id);
CREATE INDEX IF NOT EXISTS idx_amenity_bookings_date ON public.amenity_bookings(booking_date);
CREATE INDEX IF NOT EXISTS idx_tenant_technician_tracking_request_id ON public.tenant_technician_tracking(maintenance_request_id);

-- Enable RLS
ALTER TABLE public.property_management_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_app_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.amenity_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_technician_tracking ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "PM companies can view their own data"
ON public.property_management_companies FOR SELECT
TO authenticated
USING (
  property_management_companies.id IN (
    SELECT tp.pm_company_id FROM public.tenant_profiles tp WHERE tp.user_id = auth.uid()
  ) OR
  get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Tenants can view their own profile"
ON public.tenant_profiles FOR SELECT
TO authenticated
USING (user_id = auth.uid() OR get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Tenants can update their own profile"
ON public.tenant_profiles FOR UPDATE
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "System can create tenant profiles"
ON public.tenant_profiles FOR INSERT
TO authenticated
WITH CHECK (user_id = auth.uid() OR get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Participants can view communications"
ON public.tenant_communications FOR SELECT
TO authenticated
USING (
  sender_id = auth.uid() OR 
  tenant_profile_id IN (SELECT tp.id FROM public.tenant_profiles tp WHERE tp.user_id = auth.uid()) OR
  get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Participants can create communications"
ON public.tenant_communications FOR INSERT
TO authenticated
WITH CHECK (
  sender_id = auth.uid() AND (
    tenant_profile_id IN (SELECT tp.id FROM public.tenant_profiles tp WHERE tp.user_id = auth.uid()) OR
    get_current_user_role() IN ('admin', 'manager', 'vendor_tech')
  )
);

CREATE POLICY "Tenants can manage their bookings"
ON public.amenity_bookings FOR ALL
TO authenticated
USING (
  tenant_profile_id IN (SELECT tp.id FROM public.tenant_profiles tp WHERE tp.user_id = auth.uid()) OR
  get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Tenants can view technician tracking"
ON public.tenant_technician_tracking FOR SELECT
TO authenticated
USING (
  is_visible_to_tenant = true AND (
    maintenance_request_id IN (
      SELECT mr.id FROM public.maintenance_requests mr 
      JOIN public.tenant_profiles tp ON mr.tenant_profile_id = tp.id 
      WHERE tp.user_id = auth.uid()
    ) OR
    get_current_user_role() IN ('admin', 'manager')
  )
);

-- Updated triggers for timestamps
CREATE TRIGGER update_pm_companies_updated_at
  BEFORE UPDATE ON public.property_management_companies
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_tenant_app_configs_updated_at
  BEFORE UPDATE ON public.tenant_app_configs
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_tenant_profiles_updated_at
  BEFORE UPDATE ON public.tenant_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_amenity_bookings_updated_at
  BEFORE UPDATE ON public.amenity_bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_tenant_technician_tracking_updated_at
  BEFORE UPDATE ON public.tenant_technician_tracking
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();