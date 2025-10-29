-- Create demo tenant user and all required demo data

-- First, check if the user already exists and delete any existing demo data to avoid conflicts
DELETE FROM public.tenant_profiles WHERE user_id = '550e8400-e29b-41d4-a716-446655440005';
DELETE FROM public.profiles WHERE id = '550e8400-e29b-41d4-a716-446655440005';

-- Insert the demo user directly into auth.users (this creates the actual login account)
INSERT INTO auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  is_sso_user,
  is_anonymous
) VALUES (
  '550e8400-e29b-41d4-a716-446655440005',
  '00000000-0000-0000-0000-000000000000',
  'authenticated',
  'authenticated',
  'tenant@propertyshield.ai',
  '$2a$10$dummyhashfordemopurposes123456789',
  now(),
  now(),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Demo Tenant"}',
  false,
  false,
  false
) ON CONFLICT (id) DO UPDATE SET
  email = EXCLUDED.email,
  updated_at = now();

-- Create a proper password hash for 'password'
UPDATE auth.users 
SET encrypted_password = crypt('password', gen_salt('bf'))
WHERE id = '550e8400-e29b-41d4-a716-446655440005';

-- Create the demo profile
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
  name = EXCLUDED.name,
  email = EXCLUDED.email,
  role = EXCLUDED.role;

-- Create property management company (ensure it exists)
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

-- Create demo property (ensure it exists)
INSERT INTO public.properties (
  id,
  name,
  address,
  property_type,
  units_count,
  pm_company_id,
  emergency_contacts,
  property_details
) VALUES (
  '550e8400-e29b-41d4-a716-446655440200',
  'Sunset Gardens Apartments',
  '123 Demo Street, Demo City, DC 12345',
  'multi_family',
  100,
  '550e8400-e29b-41d4-a716-446655440100',
  '[{"name": "Emergency Maintenance", "phone": "+1-555-0911", "type": "emergency"}]'::jsonb,
  '{
    "amenities": ["pool", "gym", "parking", "laundry"],
    "pet_policy": "pets_allowed",
    "lease_terms": ["12_month", "month_to_month"]
  }'::jsonb
) ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  pm_company_id = EXCLUDED.pm_company_id;

-- Now create the tenant profile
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
  user_id = EXCLUDED.user_id,
  is_active = EXCLUDED.is_active;