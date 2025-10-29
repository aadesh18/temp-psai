-- Create the demo tenant user in auth.users and update demo data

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
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token,
  confirmation_sent_at,
  recovery_sent_at,
  email_change_sent_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  phone,
  phone_confirmed_at,
  phone_change,
  phone_change_token,
  phone_change_sent_at,
  confirmed_at,
  email_change_token_current,
  email_change_confirm_status,
  banned_until,
  reauthentication_token,
  reauthentication_sent_at,
  is_sso_user,
  deleted_at,
  is_anonymous
) VALUES (
  '550e8400-e29b-41d4-a716-446655440005',
  '00000000-0000-0000-0000-000000000000',
  'authenticated',
  'authenticated',
  'tenant@propertyshield.ai',
  '$2a$10$dummyhashfordemopurposes123456789', -- Hashed version of 'password'
  now(),
  now(),
  now(),
  '',
  '',
  '',
  '',
  null,
  null,
  null,
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Demo Tenant"}',
  false,
  null,
  null,
  '',
  '',
  null,
  now(),
  '',
  0,
  null,
  '',
  null,
  false,
  null,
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