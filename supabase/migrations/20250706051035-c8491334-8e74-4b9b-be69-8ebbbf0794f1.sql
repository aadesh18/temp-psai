-- Enhanced Time Tracking System Database Schema (Fixed)

-- Create vendor company configuration table
CREATE TABLE IF NOT EXISTS public.vendor_company_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name TEXT NOT NULL,
  break_15_minutes_enabled BOOLEAN DEFAULT true,
  lunch_30_minutes_enabled BOOLEAN DEFAULT true,
  lunch_60_minutes_enabled BOOLEAN DEFAULT true,
  standard_work_hours_per_week INTEGER DEFAULT 40,
  overtime_warning_hours INTEGER DEFAULT 35,
  max_shift_hours INTEGER DEFAULT 12,
  break_reminder_interval_minutes INTEGER DEFAULT 240, -- 4 hours
  lunch_reminder_interval_minutes INTEGER DEFAULT 360, -- 6 hours
  auto_clock_out_enabled BOOLEAN DEFAULT true,
  auto_clock_out_time TIME DEFAULT '18:00:00',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Add break_type and duration to vendor_time_entries
ALTER TABLE public.vendor_time_entries 
ADD COLUMN IF NOT EXISTS break_type TEXT CHECK (break_type IN ('15_minute', '30_minute_lunch', '60_minute_lunch')),
ADD COLUMN IF NOT EXISTS break_duration_minutes INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS weekly_hours_total NUMERIC DEFAULT 0,
ADD COLUMN IF NOT EXISTS is_overtime BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS shift_date DATE DEFAULT CURRENT_DATE;

-- Create AI monitoring tables
CREATE TABLE IF NOT EXISTS public.time_tracking_ai_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  alert_type TEXT NOT NULL CHECK (alert_type IN ('break_reminder', 'lunch_reminder', 'overtime_warning', 'clock_out_reminder', 'compliance_violation')),
  alert_message TEXT NOT NULL,
  severity TEXT DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  is_acknowledged BOOLEAN DEFAULT false,
  acknowledged_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create overtime tracking table
CREATE TABLE IF NOT EXISTS public.overtime_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  week_start_date DATE NOT NULL,
  regular_hours NUMERIC DEFAULT 0,
  overtime_hours NUMERIC DEFAULT 0,
  total_hours NUMERIC DEFAULT 0,
  overtime_rate NUMERIC DEFAULT 1.5,
  is_approved BOOLEAN DEFAULT false,
  approved_by UUID REFERENCES profiles(id),
  approved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(vendor_tech_id, week_start_date)
);

-- Create compliance tracking table
CREATE TABLE IF NOT EXISTS public.break_compliance_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  shift_date DATE NOT NULL,
  shift_start_time TIMESTAMP WITH TIME ZONE,
  shift_end_time TIMESTAMP WITH TIME ZONE,
  required_breaks INTEGER DEFAULT 0,
  taken_breaks INTEGER DEFAULT 0,
  required_lunch BOOLEAN DEFAULT false,
  taken_lunch BOOLEAN DEFAULT false,
  compliance_score NUMERIC DEFAULT 1.0,
  violations JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(vendor_tech_id, shift_date)
);

-- Enable RLS on new tables
ALTER TABLE public.vendor_company_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.time_tracking_ai_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.overtime_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.break_compliance_tracking ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Admins can manage company config" ON public.vendor_company_config
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager'));

CREATE POLICY "Vendor techs can view company config" ON public.vendor_company_config
  FOR SELECT USING (get_current_user_role() IN ('vendor_tech', 'vendor_admin', 'vendor_manager', 'admin', 'manager'));

CREATE POLICY "Vendor techs can view their alerts" ON public.time_tracking_ai_alerts
  FOR SELECT USING (vendor_tech_id = auth.uid());

CREATE POLICY "Vendor techs can acknowledge their alerts" ON public.time_tracking_ai_alerts
  FOR UPDATE USING (vendor_tech_id = auth.uid());

CREATE POLICY "System can create AI alerts" ON public.time_tracking_ai_alerts
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Vendor techs can view their overtime" ON public.overtime_tracking
  FOR SELECT USING (vendor_tech_id = auth.uid() OR get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager'));

CREATE POLICY "System can manage overtime tracking" ON public.overtime_tracking
  FOR ALL USING (true);

CREATE POLICY "Vendor techs can view their compliance" ON public.break_compliance_tracking
  FOR SELECT USING (vendor_tech_id = auth.uid() OR get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager'));

CREATE POLICY "System can manage compliance tracking" ON public.break_compliance_tracking
  FOR ALL USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_vendor_time_entries_shift_date ON public.vendor_time_entries(vendor_tech_id, shift_date);
CREATE INDEX IF NOT EXISTS idx_time_tracking_ai_alerts_vendor_tech ON public.time_tracking_ai_alerts(vendor_tech_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_overtime_tracking_week ON public.overtime_tracking(vendor_tech_id, week_start_date);
CREATE INDEX IF NOT EXISTS idx_compliance_tracking_date ON public.break_compliance_tracking(vendor_tech_id, shift_date);

-- Insert default company configuration
INSERT INTO public.vendor_company_config (company_name) VALUES ('Default Company')
ON CONFLICT DO NOTHING;