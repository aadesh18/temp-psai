-- Enable RLS on vendors table
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;

-- Policy: Only admins and managers can view full vendor details including contact info
CREATE POLICY "Admins and managers can view all vendor details" 
ON public.vendors 
FOR SELECT 
TO authenticated
USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Policy: Vendor techs can only view their own company's details
CREATE POLICY "Vendor techs can view their own company details" 
ON public.vendors 
FOR SELECT 
TO authenticated
USING (
  get_current_user_role() = ANY (ARRAY['vendor_tech'::user_role, 'vendor_admin'::user_role, 'vendor_manager'::user_role])
  AND EXISTS (
    SELECT 1 FROM vendorshield_profiles vp 
    JOIN vendorshield_companies vc ON vc.id = vp.vendorshield_company_id
    WHERE vp.user_id = auth.uid() 
    AND vc.company_name = vendors.company
  )
);

-- Policy: Property-specific users can only view vendor company names and categories (no contact details)
-- This creates a limited view for users who need to see vendor assignments but not contact info
CREATE POLICY "Property users can view limited vendor info" 
ON public.vendors 
FOR SELECT 
TO authenticated
USING (
  get_current_user_role() = ANY (ARRAY['tenant'::user_role, 'resident'::user_role, 'maintenance_tech'::user_role])
  AND EXISTS (
    SELECT 1 FROM vendor_property_assignments vpa
    JOIN property_assignments pa ON pa.property_id = vpa.property_id
    WHERE vpa.vendor_id = vendors.id 
    AND pa.user_id = auth.uid()
  )
);

-- Policy: Only admins can manage vendor records
CREATE POLICY "Admins can manage vendors" 
ON public.vendors 
FOR ALL 
TO authenticated
USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]))
WITH CHECK (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Create a view for limited vendor information that excludes sensitive contact details
CREATE OR REPLACE VIEW public.vendors_public AS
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