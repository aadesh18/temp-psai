-- Fix Extension in Public Schema security issue
-- Move pg_trgm extension from public schema to dedicated extensions schema

-- Create a dedicated schema for extensions
CREATE SCHEMA IF NOT EXISTS extensions;

-- Move the pg_trgm extension from public to extensions schema
-- Since pg_trgm is relocatable, we can move it safely
ALTER EXTENSION pg_trgm SET SCHEMA extensions;

-- Grant usage on the extensions schema to necessary roles
GRANT USAGE ON SCHEMA extensions TO authenticated;
GRANT USAGE ON SCHEMA extensions TO anon;
GRANT USAGE ON SCHEMA extensions TO service_role;

-- Update search path for functions that might use pg_trgm functions
-- Ensure they can still find the extension functions
ALTER DATABASE postgres SET search_path TO public, extensions;

-- Add comment explaining the security improvement
COMMENT ON SCHEMA extensions IS 'Dedicated schema for PostgreSQL extensions, moved from public schema for better security isolation';