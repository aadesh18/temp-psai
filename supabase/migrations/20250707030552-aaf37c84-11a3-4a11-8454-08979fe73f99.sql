-- Fix infinite recursion in vendorshield_profiles RLS policies
-- Drop existing policies that may be causing recursion
DROP POLICY IF EXISTS "Users can view their own vendorshield profile" ON vendorshield_profiles;
DROP POLICY IF EXISTS "Users can update their own vendorshield profile" ON vendorshield_profiles;
DROP POLICY IF EXISTS "Users can insert their own vendorshield profile" ON vendorshield_profiles;

-- Create simple, non-recursive RLS policies for vendorshield_profiles
CREATE POLICY "Allow users to view their own vendorshield profile"
ON vendorshield_profiles
FOR SELECT
USING (user_id = auth.uid());

CREATE POLICY "Allow users to update their own vendorshield profile"
ON vendorshield_profiles
FOR UPDATE
USING (user_id = auth.uid());

CREATE POLICY "Allow users to insert their own vendorshield profile"
ON vendorshield_profiles
FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Enable RLS on vendorshield_profiles if not already enabled
ALTER TABLE vendorshield_profiles ENABLE ROW LEVEL SECURITY;