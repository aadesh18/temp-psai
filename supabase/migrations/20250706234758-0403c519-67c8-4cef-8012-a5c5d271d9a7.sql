-- VendorShield Pro Authentication System Database Schema
-- Extends existing system for separate vendor platform with subscriptions

-- Add VendorShield Pro specific roles
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendorshield_company_admin';
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendorshield_company_manager'; 
ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'vendorshield_coordinator';

-- Create vendor companies table for VendorShield Pro
CREATE TABLE public.vendorshield_companies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  company_email TEXT NOT NULL UNIQUE,
  company_phone TEXT,
  website_url TEXT,
  business_registration_number TEXT,
  primary_contact_name TEXT NOT NULL,
  primary_contact_email TEXT NOT NULL,
  primary_contact_phone TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  state TEXT,
  zip_code TEXT,
  country TEXT DEFAULT 'US',
  company_logo_url TEXT,
  company_description TEXT,
  specialties TEXT[],
  service_areas TEXT[],
  established_year INTEGER,
  employee_count INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT true,
  subscription_status TEXT NOT NULL DEFAULT 'trial' CHECK (subscription_status IN ('trial', 'active', 'past_due', 'canceled', 'suspended')),
  subscription_tier TEXT NOT NULL DEFAULT 'basic' CHECK (subscription_tier IN ('basic', 'professional', 'enterprise')),
  subscription_start_date TIMESTAMP WITH TIME ZONE,
  subscription_end_date TIMESTAMP WITH TIME ZONE,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  monthly_price NUMERIC DEFAULT 99.00,
  onboarding_completed BOOLEAN NOT NULL DEFAULT false,
  onboarding_step INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create VendorShield Pro user profiles (extends the main profiles table concept)
CREATE TABLE public.vendorshield_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  vendorshield_company_id UUID REFERENCES vendorshield_companies(id) ON DELETE CASCADE NOT NULL,
  role user_role NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  job_title TEXT,
  avatar_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  last_login_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create vendor company invitations table
CREATE TABLE public.vendorshield_company_invitations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendorshield_company_id UUID REFERENCES vendorshield_companies(id) ON DELETE CASCADE NOT NULL,
  email TEXT NOT NULL,
  role user_role NOT NULL,
  invited_by UUID REFERENCES auth.users(id) NOT NULL,
  invitation_token TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  accepted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create subscription billing history
CREATE TABLE public.vendorshield_billing_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vendorshield_company_id UUID REFERENCES vendorshield_companies(id) ON DELETE CASCADE NOT NULL,
  stripe_invoice_id TEXT,
  amount NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  billing_period_start TIMESTAMP WITH TIME ZONE NOT NULL,
  billing_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all new tables
ALTER TABLE public.vendorshield_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendorshield_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendorshield_company_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendorshield_billing_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendorshield_companies
CREATE POLICY "Company admins can view their company" 
ON public.vendorshield_companies 
FOR SELECT 
USING (
  id IN (
    SELECT vendorshield_company_id 
    FROM vendorshield_profiles 
    WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Company admins can update their company" 
ON public.vendorshield_companies 
FOR UPDATE 
USING (
  id IN (
    SELECT vendorshield_company_id 
    FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  )
);

-- RLS Policies for vendorshield_profiles
CREATE POLICY "Users can view profiles in their company" 
ON public.vendorshield_profiles 
FOR SELECT 
USING (
  vendorshield_company_id IN (
    SELECT vendorshield_company_id 
    FROM vendorshield_profiles 
    WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can update their own profile" 
ON public.vendorshield_profiles 
FOR UPDATE 
USING (user_id = auth.uid());

CREATE POLICY "Company admins can manage profiles" 
ON public.vendorshield_profiles 
FOR ALL 
USING (
  vendorshield_company_id IN (
    SELECT vendorshield_company_id 
    FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  )
);

-- RLS Policies for invitations
CREATE POLICY "Company admins can manage invitations" 
ON public.vendorshield_company_invitations 
FOR ALL 
USING (
  vendorshield_company_id IN (
    SELECT vendorshield_company_id 
    FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  )
);

-- RLS Policies for billing history
CREATE POLICY "Company users can view billing history" 
ON public.vendorshield_billing_history 
FOR SELECT 
USING (
  vendorshield_company_id IN (
    SELECT vendorshield_company_id 
    FROM vendorshield_profiles 
    WHERE user_id = auth.uid()
  )
);

-- Create indexes for performance
CREATE INDEX idx_vendorshield_companies_email ON public.vendorshield_companies(company_email);
CREATE INDEX idx_vendorshield_companies_subscription ON public.vendorshield_companies(subscription_status, subscription_tier);
CREATE INDEX idx_vendorshield_profiles_user_id ON public.vendorshield_profiles(user_id);
CREATE INDEX idx_vendorshield_profiles_company_id ON public.vendorshield_profiles(vendorshield_company_id);
CREATE INDEX idx_vendorshield_invitations_token ON public.vendorshield_company_invitations(invitation_token);
CREATE INDEX idx_vendorshield_billing_company ON public.vendorshield_billing_history(vendorshield_company_id);

-- Create updated_at triggers
CREATE TRIGGER update_vendorshield_companies_updated_at
  BEFORE UPDATE ON public.vendorshield_companies
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_vendorshield_profiles_updated_at
  BEFORE UPDATE ON public.vendorshield_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();