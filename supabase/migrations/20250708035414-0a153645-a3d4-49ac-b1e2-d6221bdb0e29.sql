-- Create the demo tenant user in auth.users and update demo data (fixed version)

-- First, check if the user already exists and delete any existing demo data to avoid conflicts
DELETE FROM public.tenant_profiles WHERE user_id = '550e8400-e29b-41d4-a716-446655440005';
DELETE FROM public.profiles WHERE id = '550e8400-e29b-41d4-a716-446655440005';

-- Insert the demo user directly into auth.users (this creates the actual login account)
-- Only include columns that are not generated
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
  '$2a$10$dummyhashfordemopurposes123456789', -- Will be replaced with proper hash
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

-- Now recreate the demo profile data with the correct user ID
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

-- Recreate the tenant profile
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