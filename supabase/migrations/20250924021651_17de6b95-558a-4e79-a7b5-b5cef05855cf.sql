-- Fix infinite recursion in RLS policies and Security Definer issues

-- First, create security definer functions to avoid recursion
CREATE OR REPLACE FUNCTION public.user_can_access_message_thread(thread_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS(
    SELECT 1 FROM enhanced_message_threads emt
    WHERE emt.id = $1 
    AND (
      emt.created_by = auth.uid() 
      OR auth.uid() IN (
        SELECT mp.participant_id 
        FROM message_participants mp 
        JOIN enhanced_messages em ON mp.message_id = em.id 
        WHERE em.thread_id = $1
      )
      OR public.get_current_user_role() IN ('admin', 'manager')
    )
  );
$$;

CREATE OR REPLACE FUNCTION public.user_participates_in_thread(thread_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS(
    SELECT 1 FROM message_participants mp 
    JOIN enhanced_messages em ON mp.message_id = em.id 
    WHERE em.thread_id = $1 
    AND mp.participant_id = auth.uid()
  );
$$;

-- Drop problematic policies that cause infinite recursion
DROP POLICY IF EXISTS "Users can view messages in their threads" ON enhanced_messages;
DROP POLICY IF EXISTS "Users can view their thread messages" ON enhanced_messages;
DROP POLICY IF EXISTS "Users can view threads they participate in" ON enhanced_message_threads;

-- Create new, safer policies using security definer functions
CREATE POLICY "Users can view accessible threads" 
ON enhanced_message_threads
FOR SELECT 
USING (
  created_by = auth.uid() 
  OR public.get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Users can view messages in accessible threads" 
ON enhanced_messages
FOR SELECT 
USING (
  public.user_can_access_message_thread(thread_id)
  OR public.get_current_user_role() IN ('admin', 'manager')
);

-- Ensure all views are properly configured without SECURITY DEFINER
-- Re-create vendors_public view to ensure it's properly configured
DROP VIEW IF EXISTS public.vendors_public;

CREATE VIEW public.vendors_public 
WITH (security_invoker = true) AS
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

-- Grant appropriate permissions
GRANT SELECT ON public.vendors_public TO authenticated;
GRANT SELECT ON public.vendors_public TO anon;

-- Add proper comments
COMMENT ON VIEW public.vendors_public IS 'Public view of vendors table without sensitive contact information. Uses SECURITY INVOKER to respect RLS policies of the querying user.';
COMMENT ON FUNCTION public.user_can_access_message_thread(uuid) IS 'Security definer function to check thread access without recursion';
COMMENT ON FUNCTION public.user_participates_in_thread(uuid) IS 'Security definer function to check thread participation without recursion';