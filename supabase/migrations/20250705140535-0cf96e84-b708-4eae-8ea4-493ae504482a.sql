-- Create vendor field service management tables and policies
-- Now that enum values are committed, we can use them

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

-- Enable RLS on all new tables
ALTER TABLE public.vendor_time_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_property_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_order_rfis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_rfi_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_job_notes ENABLE ROW LEVEL SECURITY;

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