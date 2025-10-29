-- Fix auth.users table structure issues for demo tenant user

-- First, let's clean up any problematic demo user data
DELETE FROM auth.users WHERE id = '550e8400-e29b-41d4-a716-446655440005';
DELETE FROM public.profiles WHERE id = '550e8400-e29b-41d4-a716-446655440005';
DELETE FROM public.tenant_profiles WHERE user_id = '550e8400-e29b-41d4-a716-446655440005';

-- Insert demo user with all required auth.users columns properly set
INSERT INTO auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  invited_at,
  confirmation_token,
  confirmation_sent_at,
  recovery_token,
  recovery_sent_at,
  email_change_token_new,
  email_change,
  email_change_sent_at,
  last_sign_in_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  created_at,
  updated_at,
  phone,
  phone_confirmed_at,
  phone_change,
  phone_change_token,
  phone_change_sent_at,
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
  crypt('password', gen_salt('bf')),
  now(),
  NULL,
  '',
  NULL,
  '',
  NULL,
  '',
  '',
  NULL,
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{"name": "Demo Tenant"}',
  false,
  now(),
  now(),
  NULL,
  NULL,
  '',
  '',
  NULL,
  '',
  0,
  NULL,
  '',
  NULL,
  false,
  NULL,
  false
);

-- Recreate the profile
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
);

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
);