-- Enable Row Level Security on emergency_contacts table
ALTER TABLE public.emergency_contacts ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view emergency contacts for emergency plans they have access to
-- This assumes emergency plans are tied to properties and users have property access
CREATE POLICY "Users can view emergency contacts for accessible emergency plans" 
ON public.emergency_contacts 
FOR SELECT 
USING (
  -- Allow admins and managers to see all emergency contacts
  get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role])
  OR
  -- Allow users to see emergency contacts for emergency plans linked to their properties
  EXISTS (
    SELECT 1 
    FROM emergency_plans ep
    WHERE ep.id = emergency_contacts.emergency_plan_id
    AND user_has_property_access(ep.property_id)
  )
);

-- Policy: Only admins and managers can insert emergency contacts
CREATE POLICY "Admins can manage emergency contacts" 
ON public.emergency_contacts 
FOR INSERT 
WITH CHECK (
  get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role])
);

-- Policy: Only admins and managers can update emergency contacts
CREATE POLICY "Admins can update emergency contacts" 
ON public.emergency_contacts 
FOR UPDATE 
USING (
  get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role])
);

-- Policy: Only admins and managers can delete emergency contacts
CREATE POLICY "Admins can delete emergency contacts" 
ON public.emergency_contacts 
FOR DELETE 
USING (
  get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role])
);