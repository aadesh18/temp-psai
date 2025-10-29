-- Vendor Field Service Management System Database Schema
-- Extends existing PropertyShield AI for vendor field service capabilities

-- First, add additional vendor roles to the existing user_role enum
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendor_admin';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendor_tech';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendor_manager';

-- Create time tracking table for vendor technicians
CREATE TABLE public.vendor_time_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  work_order_id UUID REFERENCES maintenance_requests(id),
  entry_type TEXT NOT NULL CHECK (entry_type IN ('clock_in', 'clock_out', 'break_start', 'break_end', 'lunch_start', 'lunch_end')),
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  location_lat NUMERIC,
  location_lng NUMERIC,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create vendor assignments table (many-to-many relationship)
CREATE TABLE public.vendor_property_assignments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendor_id UUID REFERENCES profiles(id) NOT NULL,
  property_id UUID REFERENCES properties(id) NOT NULL,
  assigned_by UUID REFERENCES profiles(id),
  assigned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true,
  UNIQUE(vendor_id, property_id)
);

-- Create RFI (Request for Information/Proposal) system
CREATE TABLE public.work_order_rfis (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  work_order_id UUID REFERENCES maintenance_requests(id) NOT NULL,
  created_by UUID REFERENCES profiles(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  required_skills TEXT[],
  deadline TIMESTAMP WITH TIME ZONE,
  budget_max NUMERIC,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed', 'awarded')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create vendor RFI responses/bids
CREATE TABLE public.vendor_rfi_responses (  
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  rfi_id UUID REFERENCES work_order_rfis(id) NOT NULL,
  vendor_id UUID REFERENCES profiles(id) NOT NULL,
  proposed_cost NUMERIC NOT NULL,
  estimated_hours NUMERIC,
  proposal_notes TEXT,
  availability_date TIMESTAMP WITH TIME ZONE,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'withdrawn')),
  UNIQUE(rfi_id, vendor_id)
);

-- Create vendor job notes with AI assistance metadata
CREATE TABLE public.vendor_job_notes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  work_order_id UUID REFERENCES maintenance_requests(id) NOT NULL,
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  content TEXT NOT NULL,
  ai_assisted BOOLEAN NOT NULL DEFAULT false,
  ai_confidence_score NUMERIC CHECK (ai_confidence_score >= 0 AND ai_confidence_score <= 1),
  photos TEXT[], -- Array of photo URLs
  voice_note_url TEXT,
  is_private BOOLEAN NOT NULL DEFAULT false, -- Private to vendor vs visible to property manager
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add RLS policies for all new tables

-- Time entries: vendors can only see their own entries
ALTER TABLE public.vendor_time_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vendor techs can view their own time entries" 
ON public.vendor_time_entries 
FOR SELECT 
USING (vendor_tech_id = auth.uid());

CREATE POLICY "Vendor techs can insert their own time entries" 
ON public.vendor_time_entries 
FOR INSERT 
WITH CHECK (vendor_tech_id = auth.uid());

CREATE POLICY "Vendor admins can view their team's time entries" 
ON public.vendor_time_entries 
FOR SELECT 
USING (
  get_current_user_role() IN ('vendor_admin', 'vendor_manager') OR
  get_current_user_role() IN ('admin', 'manager')
);

-- Property assignments: vendors can see their assigned properties
ALTER TABLE public.vendor_property_assignments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vendors can view their property assignments" 
ON public.vendor_property_assignments 
FOR SELECT 
USING (
  vendor_id = auth.uid() OR 
  get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager')
);

CREATE POLICY "Admins can manage property assignments" 
ON public.vendor_property_assignments 
FOR ALL 
USING (get_current_user_role() IN ('admin', 'manager'));

-- RFIs: visible to all vendors and property managers
ALTER TABLE public.work_order_rfis ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view RFIs" 
ON public.work_order_rfis 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Property managers can create RFIs" 
ON public.work_order_rfis 
FOR INSERT 
WITH CHECK (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Property managers can update RFIs" 
ON public.work_order_rfis 
FOR UPDATE 
USING (get_current_user_role() IN ('admin', 'manager'));

-- RFI responses: vendors can create and see their own responses
ALTER TABLE public.vendor_rfi_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vendors can view RFI responses" 
ON public.vendor_rfi_responses 
FOR SELECT 
USING (
  vendor_id = auth.uid() OR 
  get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Vendors can create RFI responses" 
ON public.vendor_rfi_responses 
FOR INSERT 
WITH CHECK (vendor_id = auth.uid() AND get_current_user_role() LIKE 'vendor%');

CREATE POLICY "Vendors can update their own RFI responses" 
ON public.vendor_rfi_responses 
FOR UPDATE 
USING (vendor_id = auth.uid());

-- Job notes: vendors can create and view notes for their assigned work orders
ALTER TABLE public.vendor_job_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vendor techs can view job notes for assigned work orders" 
ON public.vendor_job_notes 
FOR SELECT 
USING (
  vendor_tech_id = auth.uid() OR
  get_current_user_role() IN ('admin', 'manager') OR
  (is_private = false AND EXISTS (
    SELECT 1 FROM maintenance_requests 
    WHERE id = work_order_id AND assigned_vendor = auth.uid()
  ))
);

CREATE POLICY "Vendor techs can create job notes" 
ON public.vendor_job_notes 
FOR INSERT 
WITH CHECK (vendor_tech_id = auth.uid());

CREATE POLICY "Vendor techs can update their own job notes" 
ON public.vendor_job_notes 
FOR UPDATE 
USING (vendor_tech_id = auth.uid());

-- Create triggers for updated_at timestamps
CREATE TRIGGER update_work_order_rfis_updated_at
  BEFORE UPDATE ON public.work_order_rfis
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_vendor_job_notes_updated_at
  BEFORE UPDATE ON public.vendor_job_notes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Create indexes for performance
CREATE INDEX idx_vendor_time_entries_vendor_tech_id ON public.vendor_time_entries(vendor_tech_id);
CREATE INDEX idx_vendor_time_entries_work_order_id ON public.vendor_time_entries(work_order_id);
CREATE INDEX idx_vendor_time_entries_timestamp ON public.vendor_time_entries(timestamp DESC);
CREATE INDEX idx_vendor_property_assignments_vendor_id ON public.vendor_property_assignments(vendor_id);
CREATE INDEX idx_vendor_property_assignments_property_id ON public.vendor_property_assignments(property_id);
CREATE INDEX idx_work_order_rfis_status ON public.work_order_rfis(status);
CREATE INDEX idx_vendor_rfi_responses_rfi_id ON public.vendor_rfi_responses(rfi_id);
CREATE INDEX idx_vendor_rfi_responses_vendor_id ON public.vendor_rfi_responses(vendor_id);
CREATE INDEX idx_vendor_job_notes_work_order_id ON public.vendor_job_notes(work_order_id);
CREATE INDEX idx_vendor_job_notes_vendor_tech_id ON public.vendor_job_notes(vendor_tech_id);