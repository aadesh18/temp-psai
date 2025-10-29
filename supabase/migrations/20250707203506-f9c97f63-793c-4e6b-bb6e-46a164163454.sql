-- Phase 1A: Multi-Tenant Dispatch Database Schema (Fixed)
-- Create VendorShield companies table
CREATE TABLE IF NOT EXISTS public.vendorshield_companies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'inactive', 'trial', 'suspended')),
  subscription_tier TEXT DEFAULT 'professional' CHECK (subscription_tier IN ('basic', 'professional', 'enterprise')),
  onboarding_completed BOOLEAN DEFAULT false,
  settings JSONB DEFAULT '{
    "auto_assignment": false,
    "assignment_radius_miles": 25,
    "notification_preferences": {
      "email": true,
      "sms": true,
      "push": true
    },
    "business_hours": {
      "monday": {"start": "08:00", "end": "17:00"},
      "tuesday": {"start": "08:00", "end": "17:00"},
      "wednesday": {"start": "08:00", "end": "17:00"},
      "thursday": {"start": "08:00", "end": "17:00"},
      "friday": {"start": "08:00", "end": "17:00"},
      "saturday": {"start": "09:00", "end": "15:00"},
      "sunday": {"start": null, "end": null}
    }
  }'::jsonb,
  contact_info JSONB DEFAULT '{}',
  service_areas JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create vendor clients table for non-PropertyShield customers
CREATE TABLE IF NOT EXISTS public.vendor_clients (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendorshield_company_id UUID NOT NULL REFERENCES vendorshield_companies(id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  client_type TEXT DEFAULT 'direct' CHECK (client_type IN ('direct', 'referral', 'partnership')),
  contact_info JSONB DEFAULT '{
    "primary_contact": "",
    "phone": "",
    "email": "",
    "address": ""
  }',
  service_addresses JSONB DEFAULT '[]',
  billing_info JSONB DEFAULT '{}',
  service_preferences JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create dispatch assignments tracking table
CREATE TABLE IF NOT EXISTS public.dispatch_assignments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID NOT NULL REFERENCES maintenance_requests(id) ON DELETE CASCADE,
  assigned_by UUID NOT NULL REFERENCES vendorshield_profiles(id),
  assigned_to UUID NOT NULL REFERENCES profiles(id),
  assignment_method TEXT DEFAULT 'manual' CHECK (assignment_method IN ('manual', 'auto_location', 'auto_skills', 'auto_availability', 'ai_recommendation')),
  assignment_metadata JSONB DEFAULT '{
    "assignment_reason": "",
    "distance_miles": null,
    "estimated_travel_time": null,
    "technician_skill_match": null,
    "priority_override": false
  }',
  assignment_status TEXT DEFAULT 'assigned' CHECK (assignment_status IN ('assigned', 'accepted', 'declined', 'reassigned', 'completed')),
  accepted_at TIMESTAMP WITH TIME ZONE,
  declined_at TIMESTAMP WITH TIME ZONE,
  decline_reason TEXT,
  reassignment_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Extend maintenance_requests table for multi-tenant context
ALTER TABLE public.maintenance_requests 
ADD COLUMN IF NOT EXISTS client_type TEXT DEFAULT 'propertyshield' CHECK (client_type IN ('propertyshield', 'direct_client'));

ALTER TABLE public.maintenance_requests 
ADD COLUMN IF NOT EXISTS assigned_vendor_company_id UUID REFERENCES vendorshield_companies(id);

ALTER TABLE public.maintenance_requests 
ADD COLUMN IF NOT EXISTS vendor_client_id UUID REFERENCES vendor_clients(id);

ALTER TABLE public.maintenance_requests 
ADD COLUMN IF NOT EXISTS client_context JSONB DEFAULT '{
  "client_name": "",
  "billing_type": "propertyshield",
  "special_instructions": "",
  "access_requirements": {}
}';

-- Enable RLS on new tables
ALTER TABLE public.vendorshield_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dispatch_assignments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendorshield_companies
DROP POLICY IF EXISTS "VendorShield admins can manage their company" ON public.vendorshield_companies;
CREATE POLICY "VendorShield admins can manage their company"
ON public.vendorshield_companies
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND vendorshield_company_id = vendorshield_companies.id
    AND role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  )
);

DROP POLICY IF EXISTS "VendorShield users can view their company" ON public.vendorshield_companies;
CREATE POLICY "VendorShield users can view their company"
ON public.vendorshield_companies
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND vendorshield_company_id = vendorshield_companies.id
  )
);

-- RLS Policies for vendor_clients
DROP POLICY IF EXISTS "VendorShield company members can manage their clients" ON public.vendor_clients;
CREATE POLICY "VendorShield company members can manage their clients"
ON public.vendor_clients
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND vendorshield_company_id = vendor_clients.vendorshield_company_id
  )
);

-- RLS Policies for dispatch_assignments
DROP POLICY IF EXISTS "VendorShield coordinators can manage assignments" ON public.dispatch_assignments;
CREATE POLICY "VendorShield coordinators can manage assignments"
ON public.dispatch_assignments
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM vendorshield_profiles vp
    JOIN maintenance_requests mr ON mr.id = dispatch_assignments.maintenance_request_id
    WHERE vp.user_id = auth.uid() 
    AND vp.vendorshield_company_id = mr.assigned_vendor_company_id
    AND vp.role IN ('vendorshield_company_admin', 'vendorshield_coordinator', 'vendorshield_company_manager')
  )
);

DROP POLICY IF EXISTS "Assigned technicians can view their assignments" ON public.dispatch_assignments;
CREATE POLICY "Assigned technicians can view their assignments"
ON public.dispatch_assignments
FOR SELECT
USING (assigned_to = auth.uid());

DROP POLICY IF EXISTS "Assigned technicians can update assignment status" ON public.dispatch_assignments;
CREATE POLICY "Assigned technicians can update assignment status"
ON public.dispatch_assignments
FOR UPDATE
USING (assigned_to = auth.uid())
WITH CHECK (assigned_to = auth.uid());

-- Update maintenance_requests RLS for multi-tenant context
DROP POLICY IF EXISTS "Multi-tenant maintenance requests access" ON public.maintenance_requests;
CREATE POLICY "Multi-tenant maintenance requests access"
ON public.maintenance_requests
FOR SELECT
USING (
  -- PropertyShield users can see PropertyShield jobs for their properties
  (client_type = 'propertyshield' AND (
    EXISTS (SELECT 1 FROM property_assignments WHERE property_id = maintenance_requests.property_id AND user_id = auth.uid()) OR
    get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
  )) OR
  -- VendorShield users can see jobs assigned to their company
  (assigned_vendor_company_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND vendorshield_company_id = maintenance_requests.assigned_vendor_company_id
  )) OR
  -- Direct client jobs visible to the vendor company that owns them
  (client_type = 'direct_client' AND vendor_client_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM vendor_clients vc
    JOIN vendorshield_profiles vp ON vp.vendorshield_company_id = vc.vendorshield_company_id
    WHERE vc.id = maintenance_requests.vendor_client_id 
    AND vp.user_id = auth.uid()
  ))
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_maintenance_requests_client_type ON maintenance_requests(client_type);
CREATE INDEX IF NOT EXISTS idx_maintenance_requests_vendor_company ON maintenance_requests(assigned_vendor_company_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_requests_vendor_client ON maintenance_requests(vendor_client_id);
CREATE INDEX IF NOT EXISTS idx_dispatch_assignments_maintenance_request ON dispatch_assignments(maintenance_request_id);
CREATE INDEX IF NOT EXISTS idx_dispatch_assignments_assigned_to ON dispatch_assignments(assigned_to);
CREATE INDEX IF NOT EXISTS idx_vendor_clients_company ON vendor_clients(vendorshield_company_id);

-- Add triggers for updated_at columns (drop and recreate to avoid conflicts)
DROP TRIGGER IF EXISTS update_vendorshield_companies_updated_at ON public.vendorshield_companies;
CREATE TRIGGER update_vendorshield_companies_updated_at
BEFORE UPDATE ON public.vendorshield_companies
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS update_vendor_clients_updated_at ON public.vendor_clients;
CREATE TRIGGER update_vendor_clients_updated_at
BEFORE UPDATE ON public.vendor_clients
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS update_dispatch_assignments_updated_at ON public.dispatch_assignments;
CREATE TRIGGER update_dispatch_assignments_updated_at
BEFORE UPDATE ON public.dispatch_assignments
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- Enable realtime for dispatch operations
ALTER TABLE public.dispatch_assignments REPLICA IDENTITY FULL;
ALTER TABLE public.vendor_clients REPLICA IDENTITY FULL;
ALTER TABLE public.vendorshield_companies REPLICA IDENTITY FULL;

-- Add tables to realtime publication
ALTER publication supabase_realtime ADD TABLE public.dispatch_assignments;
ALTER publication supabase_realtime ADD TABLE public.vendor_clients;
ALTER publication supabase_realtime ADD TABLE public.vendorshield_companies;