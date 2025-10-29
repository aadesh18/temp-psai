-- Fix recursive RLS policies on vendorshield_profiles
-- Drop the problematic recursive policies
DROP POLICY IF EXISTS "Company admins can manage profiles" ON vendorshield_profiles;
DROP POLICY IF EXISTS "Users can view profiles in their company" ON vendorshield_profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON vendorshield_profiles;

-- Drop duplicate policies to clean up
DROP POLICY IF EXISTS "Allow users to update their own vendorshield profile" ON vendorshield_profiles;

-- Create a security definer function to get user's vendorshield company safely
CREATE OR REPLACE FUNCTION public.get_user_vendorshield_company_id()
RETURNS uuid
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT vendorshield_company_id 
  FROM vendorshield_profiles 
  WHERE user_id = auth.uid() 
  LIMIT 1;
$$;

-- Create a security definer function to check if user is vendorshield admin
CREATE OR REPLACE FUNCTION public.is_vendorshield_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE  
AS $$
  SELECT EXISTS(
    SELECT 1 FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  );
$$;

-- Create simple, non-recursive policies
CREATE POLICY "VendorShield users can view their own profile"
ON vendorshield_profiles
FOR SELECT
USING (user_id = auth.uid());

CREATE POLICY "VendorShield users can update their own profile"  
ON vendorshield_profiles
FOR UPDATE
USING (user_id = auth.uid());

CREATE POLICY "VendorShield users can insert their own profile"
ON vendorshield_profiles  
FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Allow viewing profiles in same company (non-recursive)
CREATE POLICY "VendorShield users can view company profiles"
ON vendorshield_profiles
FOR SELECT
USING (
  vendorshield_company_id = public.get_user_vendorshield_company_id()
  OR public.is_vendorshield_admin()
);