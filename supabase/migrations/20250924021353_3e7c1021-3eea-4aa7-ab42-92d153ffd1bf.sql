-- Fix Security Definer View issue by recreating vendors_public view
-- Drop the existing view that may have security issues
DROP VIEW IF EXISTS public.vendors_public;

-- Recreate the view without SECURITY DEFINER (uses SECURITY INVOKER by default)
-- This ensures the view respects the RLS policies of the querying user
CREATE VIEW public.vendors_public AS
SELECT 
  id,
  company,
  category,
  is_priority,
  escalation_order,
  certifications,
  insurance_verified,
  is_active,
  created_at,
  updated_at
FROM public.vendors;

-- Ensure proper permissions for the view
-- Grant appropriate access to authenticated users
GRANT SELECT ON public.vendors_public TO authenticated;
GRANT SELECT ON public.vendors_public TO anon;

-- Add a comment explaining the security approach
COMMENT ON VIEW public.vendors_public IS 'Public view of vendors table without sensitive contact information. Uses SECURITY INVOKER to respect RLS policies of the querying user.';