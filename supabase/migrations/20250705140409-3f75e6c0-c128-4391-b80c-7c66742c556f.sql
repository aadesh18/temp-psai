-- Add new vendor roles to existing user_role enum
-- These need to be committed before they can be used

ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendor_admin';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendor_tech';  
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendor_manager';