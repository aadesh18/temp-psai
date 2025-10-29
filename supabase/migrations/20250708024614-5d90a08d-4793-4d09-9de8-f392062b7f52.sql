-- Add customer rating fields to maintenance_requests table
ALTER TABLE public.maintenance_requests 
ADD COLUMN customer_rating integer,
ADD COLUMN customer_notes text,
ADD COLUMN rating_submitted_at timestamp with time zone;

-- Create vendor technician profiles table
CREATE TABLE public.vendor_technician_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  specializations TEXT[] DEFAULT '{}',
  certifications TEXT[] DEFAULT '{}',
  years_experience INTEGER DEFAULT 0,
  phone TEXT,
  rating DECIMAL(3,2) DEFAULT 5.0,
  completed_jobs INTEGER DEFAULT 0,
  hourly_rate DECIMAL(8,2),
  availability_schedule JSONB DEFAULT '{}',
  service_area_radius INTEGER DEFAULT 25,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create tenant communications table
CREATE TABLE public.tenant_communications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tenant_profile_id UUID NOT NULL,
  maintenance_request_id UUID,
  sender_type TEXT NOT NULL CHECK (sender_type IN ('tenant', 'technician', 'vendor', 'system')),
  content TEXT NOT NULL,
  message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'voice', 'system')),
  attachments JSONB DEFAULT '[]',
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (tenant_profile_id) REFERENCES public.tenant_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (maintenance_request_id) REFERENCES public.maintenance_requests(id) ON DELETE CASCADE
);

-- Create customer ratings table
CREATE TABLE public.customer_ratings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID NOT NULL,
  customer_id UUID NOT NULL,
  overall_rating INTEGER NOT NULL CHECK (overall_rating >= 1 AND overall_rating <= 5),
  quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
  timeliness_rating INTEGER CHECK (timeliness_rating >= 1 AND timeliness_rating <= 5),
  communication_rating INTEGER CHECK (communication_rating >= 1 AND communication_rating <= 5),
  professionalism_rating INTEGER CHECK (professionalism_rating >= 1 AND professionalism_rating <= 5),
  would_request_again BOOLEAN,
  comments TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  FOREIGN KEY (maintenance_request_id) REFERENCES public.maintenance_requests(id) ON DELETE CASCADE
);

-- Enable RLS
ALTER TABLE public.vendor_technician_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_ratings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendor_technician_profiles
CREATE POLICY "Technicians can view and update their profiles" ON public.vendor_technician_profiles
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "Anyone can view technician profiles" ON public.vendor_technician_profiles
  FOR SELECT USING (true);

-- RLS Policies for tenant_communications
CREATE POLICY "Tenants can manage their communications" ON public.tenant_communications
  FOR ALL USING (
    tenant_profile_id IN (
      SELECT tp.id FROM tenant_profiles tp WHERE tp.user_id = auth.uid()
    )
  );

CREATE POLICY "Technicians can view communications for their jobs" ON public.tenant_communications
  FOR SELECT USING (
    maintenance_request_id IN (
      SELECT mr.id FROM maintenance_requests mr WHERE mr.assigned_to = auth.uid()
    )
  );

CREATE POLICY "System can insert communications" ON public.tenant_communications
  FOR INSERT WITH CHECK (true);

-- RLS Policies for customer_ratings
CREATE POLICY "Customers can create ratings" ON public.customer_ratings
  FOR INSERT WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Customers can view their ratings" ON public.customer_ratings
  FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Technicians and admins can view ratings" ON public.customer_ratings
  FOR SELECT USING (
    get_current_user_role() IN ('admin', 'manager') OR
    maintenance_request_id IN (
      SELECT mr.id FROM maintenance_requests mr WHERE mr.assigned_to = auth.uid()
    )
  );

-- Create indexes
CREATE INDEX idx_vendor_technician_profiles_user_id ON public.vendor_technician_profiles(user_id);
CREATE INDEX idx_tenant_communications_tenant_profile ON public.tenant_communications(tenant_profile_id);
CREATE INDEX idx_tenant_communications_maintenance_request ON public.tenant_communications(maintenance_request_id);
CREATE INDEX idx_customer_ratings_maintenance_request ON public.customer_ratings(maintenance_request_id);
CREATE INDEX idx_customer_ratings_customer ON public.customer_ratings(customer_id);

-- Create trigger for updated_at
CREATE TRIGGER update_vendor_technician_profiles_updated_at
  BEFORE UPDATE ON public.vendor_technician_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();