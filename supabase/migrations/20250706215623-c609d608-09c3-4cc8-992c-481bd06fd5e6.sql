-- Create vendor companies table
CREATE TABLE public.vendor_companies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL UNIQUE,
  contact_email TEXT,
  contact_phone TEXT,
  address TEXT,
  website TEXT,
  license_number TEXT,
  insurance_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.vendor_companies ENABLE ROW LEVEL SECURITY;

-- Create policies for vendor companies
CREATE POLICY "Admins can manage vendor companies" 
ON public.vendor_companies 
FOR ALL 
USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]))
WITH CHECK (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Vendor users can view companies" 
ON public.vendor_companies 
FOR SELECT 
USING (get_current_user_role() = ANY (ARRAY['vendor_tech'::user_role, 'vendor_admin'::user_role, 'vendor_manager'::user_role]));

-- Add company_id to profiles table for vendor association
ALTER TABLE public.profiles ADD COLUMN company_id UUID REFERENCES public.vendor_companies(id);

-- Create index for better performance
CREATE INDEX idx_profiles_company_id ON public.profiles(company_id);

-- Add trigger for updated_at
CREATE TRIGGER update_vendor_companies_updated_at
  BEFORE UPDATE ON public.vendor_companies
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();