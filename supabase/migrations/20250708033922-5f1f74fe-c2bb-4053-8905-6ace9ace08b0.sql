-- Create demo profile and tenant data

-- First, create a profile for the tenant demo user
INSERT INTO public.profiles (
  id,
  name,
  email,
  role
) VALUES (
  '550e8400-e29b-41d4-a716-446655440005',
  'Demo Tenant',
  'tenant@propertyshield.ai',
  'tenant'
) ON CONFLICT (id) DO UPDATE SET
  role = EXCLUDED.role;

-- Create property management company
INSERT INTO public.property_management_companies (
  id,
  company_name,
  company_email,
  subscription_tier,
  is_active,
  tenant_app_branding,
  feature_config
) VALUES (
  '550e8400-e29b-41d4-a716-446655440100',
  'Demo Property Management LLC',
  'admin@demoproperty.com',
  'enterprise',
  true,
  '{
    "app_name": "Demo Tenant Portal",
    "primary_color": "#dc2626",
    "secondary_color": "#000000",
    "logo_url": null
  }'::jsonb,
  '{
    "amenity_booking": true,
    "package_management": true,
    "visitor_access": true,
    "maintenance_requests": true,
    "communication": true
  }'::jsonb
) ON CONFLICT (id) DO UPDATE SET
  company_name = EXCLUDED.company_name,
  tenant_app_branding = EXCLUDED.tenant_app_branding,
  feature_config = EXCLUDED.feature_config;

-- Create demo property
INSERT INTO public.properties (
  id,
  name,
  address,
  units,
  property_type,
  building_amenities,
  community_features
) VALUES (
  '550e8400-e29b-41d4-a716-446655440200',
  'Sunset Gardens Apartments',
  '123 Demo Street, Demo City, DC 12345',
  100,
  'multi_family',
  '["pool", "gym", "parking", "laundry"]'::jsonb,
  '{
    "pet_policy": "pets_allowed",
    "lease_terms": ["12_month", "month_to_month"]
  }'::jsonb
) ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  building_amenities = EXCLUDED.building_amenities,
  community_features = EXCLUDED.community_features;

-- Create tenant profile for demo user
INSERT INTO public.tenant_profiles (
  id,
  user_id,
  property_id,
  pm_company_id,
  unit_number,
  tenant_code,
  lease_start_date,
  lease_end_date,
  emergency_contacts,
  preferences,
  is_active
) VALUES (
  '550e8400-e29b-41d4-a716-446655440300',
  '550e8400-e29b-41d4-a716-446655440005',
  '550e8400-e29b-41d4-a716-446655440200',
  '550e8400-e29b-41d4-a716-446655440100',
  'DEMO-101',
  'DEMO2025',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '1 year',
  '[{"name": "John Emergency Contact", "phone": "+1-555-0199", "relationship": "Emergency Contact"}]'::jsonb,
  '{
    "notifications": true,
    "language": "en",
    "theme": "light"
  }'::jsonb,
  true
) ON CONFLICT (id) DO UPDATE SET
  is_active = EXCLUDED.is_active,
  property_id = EXCLUDED.property_id,
  pm_company_id = EXCLUDED.pm_company_id;