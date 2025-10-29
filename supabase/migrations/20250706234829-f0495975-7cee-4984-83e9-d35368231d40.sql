-- Add VendorShield Pro specific roles to user_role enum
-- This must be done separately before creating tables that use these values

ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendorshield_company_admin';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendorshield_company_manager'; 
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendorshield_coordinator';