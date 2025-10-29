-- Phase 1: Database Schema Updates (Fixed) - Handle existing data

-- Update user roles to include specific maintenance roles
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
        CREATE TYPE user_role AS ENUM ('admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant', 'insurance_adjuster', 'lender', 'vendor_admin', 'vendor_tech', 'vendor_manager');
    END IF;
END $$;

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