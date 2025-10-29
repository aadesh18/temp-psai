-- Create test VendorShield Pro company and credentials
-- First, create a test company
INSERT INTO vendorshield_companies (
  id,
  company_name,
  company_email,
  company_phone,
  website_url,
  primary_contact_name,
  primary_contact_email,
  primary_contact_phone,
  city,
  state,
  subscription_tier,
  subscription_status,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'Test Vendor Company',
  'test@vendorshield.com',
  '(555) 123-4567',
  'https://testvendor.com',
  'John Test Admin',
  'admin@vendorshield.com',
  '(555) 123-4567',
  'Test City',
  'CA',
  'professional',
  'active',
  now(),
  now()
) ON CONFLICT DO NOTHING;

-- Get the company ID for the profile creation
DO $$
DECLARE
  company_uuid uuid;
  user_uuid uuid := '550e8400-e29b-41d4-a716-446655440010'; -- Fixed UUID for test user
BEGIN
  -- Get the company ID
  SELECT id INTO company_uuid FROM vendorshield_companies WHERE company_email = 'test@vendorshield.com' LIMIT 1;
  
  -- Create test user in auth.users (this simulates a signed up user)
  INSERT INTO auth.users (
    id,
    email,
    encrypted_password,
    email_confirmed_at,
    created_at,
    updated_at,
    raw_user_meta_data
  ) VALUES (
    user_uuid,
    'admin@vendorshield.com',
    crypt('testpassword123', gen_salt('bf')), -- Hash the password
    now(),
    now(),
    now(),
    '{"first_name": "John", "last_name": "Admin", "role": "vendorshield_company_admin"}'::jsonb
  ) ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    encrypted_password = EXCLUDED.encrypted_password,
    raw_user_meta_data = EXCLUDED.raw_user_meta_data;
  
  -- Create the VendorShield profile
  INSERT INTO vendorshield_profiles (
    id,
    user_id,
    vendorshield_company_id,
    role,
    first_name,
    last_name,
    email,
    phone,
    job_title,
    is_active,
    created_at,
    updated_at
  ) VALUES (
    gen_random_uuid(),
    user_uuid,
    company_uuid,
    'vendorshield_company_admin',
    'John',
    'Admin',
    'admin@vendorshield.com',
    '(555) 123-4567',
    'Company Administrator',
    true,
    now(),
    now()
  ) ON CONFLICT (user_id) DO UPDATE SET
    vendorshield_company_id = EXCLUDED.vendorshield_company_id,
    role = EXCLUDED.role,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    email = EXCLUDED.email,
    phone = EXCLUDED.phone,
    job_title = EXCLUDED.job_title,
    is_active = EXCLUDED.is_active,
    updated_at = now();
END $$;