
-- Create RLS policies for the communications table to allow access to the data

-- Policy 1: Allow all authenticated users to read communications
-- This makes sense for system-wide announcements and general communications
CREATE POLICY "Authenticated users can read communications" 
ON public.communications 
FOR SELECT 
TO authenticated 
USING (true);

-- Policy 2: Allow system administrators to manage communications
-- This allows admins to create, update, and delete communications
CREATE POLICY "Admins can manage communications" 
ON public.communications 
FOR ALL 
TO authenticated 
USING (public.get_current_user_role() IN ('admin', 'manager'))
WITH CHECK (public.get_current_user_role() IN ('admin', 'manager'));

-- Policy 3: Allow users to read communications for properties they have access to
-- This adds an additional layer for property-specific communications
CREATE POLICY "Users can read property communications" 
ON public.communications 
FOR SELECT 
TO authenticated 
USING (
  property_id IS NULL OR -- System-wide communications (no property_id)
  public.user_has_property_access(property_id) -- Property-specific communications for assigned users
);
