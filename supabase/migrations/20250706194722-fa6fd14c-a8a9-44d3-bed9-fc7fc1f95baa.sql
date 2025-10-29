-- Phase 1: Database Schema Updates for In-House Maintenance Team PWA

-- Update user roles to include specific maintenance roles
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'maintenance_tech';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'maintenance_supervisor';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'maintenance_coordinator';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'maintenance_director';

-- Create property access codes table
CREATE TABLE IF NOT EXISTS public.property_access_codes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  access_type TEXT NOT NULL CHECK (access_type IN ('key', 'code', 'fob', 'combination')),
  access_value TEXT NOT NULL, -- encrypted access code/key info
  location_description TEXT, -- where to find the key/where to enter code
  instructions TEXT, -- special instructions for access
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create maintenance inventory table
CREATE TABLE IF NOT EXISTS public.maintenance_inventory (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  item_name TEXT NOT NULL,
  item_code TEXT UNIQUE,
  category TEXT NOT NULL,
  description TEXT,
  current_stock INTEGER DEFAULT 0,
  minimum_stock INTEGER DEFAULT 0,
  unit_cost NUMERIC(10,2),
  supplier TEXT,
  location TEXT, -- where item is stored
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create maintenance request approvals table
CREATE TABLE IF NOT EXISTS public.maintenance_request_approvals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID NOT NULL,
  requested_by UUID NOT NULL, -- maintenance tech who created the request
  approver_id UUID, -- coordinator/director who approves
  approval_level TEXT NOT NULL CHECK (approval_level IN ('coordinator', 'director')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'requires_director_approval')),
  estimated_cost NUMERIC(10,2),
  justification TEXT,
  approver_notes TEXT,
  approved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create inventory usage tracking
CREATE TABLE IF NOT EXISTS public.maintenance_inventory_usage (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID NOT NULL,
  inventory_item_id UUID NOT NULL REFERENCES public.maintenance_inventory(id),
  quantity_used INTEGER NOT NULL,
  cost_per_unit NUMERIC(10,2),
  used_by UUID NOT NULL, -- maintenance team member
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Update maintenance_teams table to ensure user_id is properly linked
ALTER TABLE public.maintenance_teams 
ALTER COLUMN user_id SET NOT NULL;

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_property_access_codes_property_id ON public.property_access_codes(property_id);
CREATE INDEX IF NOT EXISTS idx_property_access_codes_active ON public.property_access_codes(is_active);
CREATE INDEX IF NOT EXISTS idx_maintenance_inventory_category ON public.maintenance_inventory(category);
CREATE INDEX IF NOT EXISTS idx_maintenance_inventory_stock ON public.maintenance_inventory(current_stock);
CREATE INDEX IF NOT EXISTS idx_request_approvals_status ON public.maintenance_request_approvals(status);
CREATE INDEX IF NOT EXISTS idx_request_approvals_maintenance_id ON public.maintenance_request_approvals(maintenance_request_id);
CREATE INDEX IF NOT EXISTS idx_inventory_usage_request ON public.maintenance_inventory_usage(maintenance_request_id);

-- Enable RLS on new tables
ALTER TABLE public.property_access_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_request_approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_inventory_usage ENABLE ROW LEVEL SECURITY;

-- RLS Policies for property access codes
CREATE POLICY "Maintenance staff can view access codes for assigned properties"
ON public.property_access_codes FOR SELECT
TO authenticated
USING (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND (
    -- Supervisors and above can see all
    get_current_user_role() IN ('maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
    OR
    -- Techs can only see codes for properties they have assignments to
    EXISTS (
      SELECT 1 FROM public.maintenance_requests mr
      WHERE mr.property_id = property_access_codes.property_id
      AND mr.assigned_to = auth.uid()
      AND mr.status IN ('scheduled', 'in_progress')
    )
  )
);

-- Only coordinators and directors can manage access codes
CREATE POLICY "Coordinators can manage access codes"
ON public.property_access_codes FOR ALL
TO authenticated
USING (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'))
WITH CHECK (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'));

-- RLS Policies for maintenance inventory
CREATE POLICY "Maintenance staff can view inventory"
ON public.maintenance_inventory FOR SELECT
TO authenticated
USING (get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'));

CREATE POLICY "Coordinators can manage inventory"
ON public.maintenance_inventory FOR ALL
TO authenticated
USING (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'))
WITH CHECK (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'));

-- RLS Policies for request approvals
CREATE POLICY "Maintenance staff can view relevant approvals"
ON public.maintenance_request_approvals FOR SELECT
TO authenticated
USING (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND (
    requested_by = auth.uid() -- Can see own requests
    OR approver_id = auth.uid() -- Can see requests they need to approve
    OR get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director') -- Coordinators/directors see all
  )
);

CREATE POLICY "Maintenance techs can create approval requests"
ON public.maintenance_request_approvals FOR INSERT
TO authenticated
WITH CHECK (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND requested_by = auth.uid()
);

CREATE POLICY "Coordinators and directors can update approvals"
ON public.maintenance_request_approvals FOR UPDATE
TO authenticated
USING (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'))
WITH CHECK (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'));

-- RLS Policies for inventory usage
CREATE POLICY "Maintenance staff can view inventory usage"
ON public.maintenance_inventory_usage FOR SELECT
TO authenticated
USING (get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'));

CREATE POLICY "Maintenance staff can record inventory usage"
ON public.maintenance_inventory_usage FOR INSERT
TO authenticated
WITH CHECK (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND used_by = auth.uid()
);

-- Update triggers for updated_at columns
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_property_access_codes_updated_at
  BEFORE UPDATE ON public.property_access_codes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_maintenance_inventory_updated_at
  BEFORE UPDATE ON public.maintenance_inventory
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_maintenance_request_approvals_updated_at
  BEFORE UPDATE ON public.maintenance_request_approvals
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();