
-- Create enum for team member status
CREATE TYPE team_member_status AS ENUM ('available', 'on_job', 'en_route', 'break', 'offline');

-- Create enum for skill levels
CREATE TYPE skill_level AS ENUM ('novice', 'intermediate', 'expert', 'master');

-- Create maintenance teams table
CREATE TABLE public.maintenance_teams (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  employee_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  status team_member_status DEFAULT 'offline',
  current_location JSONB, -- {lat, lng, timestamp}
  skills JSONB DEFAULT '[]', -- Array of {skill: string, level: skill_level, certified: boolean}
  certifications TEXT[] DEFAULT '{}',
  hire_date DATE DEFAULT CURRENT_DATE,
  emergency_contact JSONB, -- {name, phone, relationship}
  shift_start TIME,
  shift_end TIME,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create team locations tracking table
CREATE TABLE public.team_locations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id UUID REFERENCES public.maintenance_teams(id) ON DELETE CASCADE,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  accuracy DECIMAL(5, 2),
  speed DECIMAL(5, 2),
  heading DECIMAL(5, 2),
  job_id UUID, -- Reference to maintenance_requests
  location_type TEXT DEFAULT 'tracking', -- 'tracking', 'job_site', 'office', 'break'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create performance metrics table
CREATE TABLE public.team_performance_metrics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id UUID REFERENCES public.maintenance_teams(id) ON DELETE CASCADE,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  insite22_score DECIMAL(5, 2) DEFAULT 0,
  jobs_completed INTEGER DEFAULT 0,
  avg_response_time INTERVAL,
  avg_completion_time INTERVAL,
  first_time_fix_rate DECIMAL(5, 2) DEFAULT 0,
  customer_satisfaction_avg DECIMAL(3, 2) DEFAULT 0,
  efficiency_score DECIMAL(5, 2) DEFAULT 0,
  safety_incidents INTEGER DEFAULT 0,
  training_hours DECIMAL(5, 2) DEFAULT 0,
  overtime_hours DECIMAL(5, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create AI dispatch logs table
CREATE TABLE public.ai_dispatch_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id),
  assigned_team_member_id UUID REFERENCES public.maintenance_teams(id),
  dispatch_algorithm_version TEXT DEFAULT 'v1.0',
  decision_factors JSONB, -- AI decision reasoning
  confidence_score DECIMAL(5, 4),
  alternative_assignments JSONB, -- Other considered options
  outcome_score DECIMAL(5, 2), -- How well the assignment worked
  feedback_incorporated BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create customer ratings table
CREATE TABLE public.customer_ratings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id),
  team_member_id UUID REFERENCES public.maintenance_teams(id),
  customer_id UUID REFERENCES public.profiles(id),
  overall_rating INTEGER CHECK (overall_rating >= 1 AND overall_rating <= 5),
  communication_rating INTEGER CHECK (communication_rating >= 1 AND communication_rating <= 5),
  timeliness_rating INTEGER CHECK (timeliness_rating >= 1 AND timeliness_rating <= 5),
  quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
  professionalism_rating INTEGER CHECK (professionalism_rating >= 1 AND professionalism_rating <= 5),
  comments TEXT,
  would_request_again BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create team assignments table
CREATE TABLE public.team_assignments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  team_member_id UUID REFERENCES public.maintenance_teams(id),
  maintenance_request_id UUID REFERENCES public.maintenance_requests(id),
  assigned_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  estimated_duration INTERVAL,
  actual_duration INTERVAL,
  assignment_method TEXT DEFAULT 'ai_dispatch', -- 'ai_dispatch', 'manual', 'emergency'
  priority_override BOOLEAN DEFAULT false,
  notes TEXT
);

-- Add indexes for performance
CREATE INDEX idx_team_locations_member_time ON public.team_locations(team_member_id, created_at DESC);
CREATE INDEX idx_team_performance_member_period ON public.team_performance_metrics(team_member_id, period_start, period_end);
CREATE INDEX idx_customer_ratings_team_member ON public.customer_ratings(team_member_id, created_at DESC);
CREATE INDEX idx_team_assignments_member_request ON public.team_assignments(team_member_id, maintenance_request_id);

-- Add updated_at triggers
CREATE TRIGGER handle_updated_at_maintenance_teams
  BEFORE UPDATE ON public.maintenance_teams
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_team_performance_metrics
  BEFORE UPDATE ON public.team_performance_metrics
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Add RLS policies
ALTER TABLE public.maintenance_teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_performance_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_dispatch_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_assignments ENABLE ROW LEVEL SECURITY;

-- RLS policies for maintenance teams
CREATE POLICY "Admin and managers can view all team members" ON public.maintenance_teams
  FOR SELECT USING (public.get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Team members can view their own profile" ON public.maintenance_teams
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admin and managers can manage team members" ON public.maintenance_teams
  FOR ALL USING (public.get_current_user_role() IN ('admin', 'manager'));

-- RLS policies for team locations
CREATE POLICY "Admin and managers can view all locations" ON public.team_locations
  FOR SELECT USING (public.get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Team members can update their own location" ON public.team_locations
  FOR INSERT WITH CHECK (
    team_member_id IN (
      SELECT id FROM public.maintenance_teams WHERE user_id = auth.uid()
    )
  );

-- RLS policies for performance metrics
CREATE POLICY "Admin and managers can view all performance metrics" ON public.team_performance_metrics
  FOR SELECT USING (public.get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Team members can view their own metrics" ON public.team_performance_metrics
  FOR SELECT USING (
    team_member_id IN (
      SELECT id FROM public.maintenance_teams WHERE user_id = auth.uid()
    )
  );

-- RLS policies for customer ratings
CREATE POLICY "Admin and managers can view all ratings" ON public.customer_ratings
  FOR SELECT USING (public.get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Customers can create ratings" ON public.customer_ratings
  FOR INSERT WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Team members can view their own ratings" ON public.customer_ratings
  FOR SELECT USING (
    team_member_id IN (
      SELECT id FROM public.maintenance_teams WHERE user_id = auth.uid()
    )
  );

-- Insert sample data for testing
INSERT INTO public.maintenance_teams (employee_id, name, phone, email, status, skills, shift_start, shift_end) VALUES
('MT001', 'Mike Rodriguez', '555-0101', 'mike.rodriguez@company.com', 'available', 
 '[{"skill": "HVAC", "level": "expert", "certified": true}, {"skill": "Electrical", "level": "intermediate", "certified": true}]',
 '08:00:00', '16:00:00'),
('MT002', 'Sarah Johnson', '555-0102', 'sarah.johnson@company.com', 'on_job',
 '[{"skill": "Plumbing", "level": "expert", "certified": true}, {"skill": "General Maintenance", "level": "expert", "certified": false}]',
 '09:00:00', '17:00:00'),
('MT003', 'David Chen', '555-0103', 'david.chen@company.com', 'en_route',
 '[{"skill": "Electrical", "level": "expert", "certified": true}, {"skill": "Security Systems", "level": "intermediate", "certified": true}]',
 '07:00:00', '15:00:00'),
('MT004', 'Lisa Thompson', '555-0104', 'lisa.thompson@company.com', 'available',
 '[{"skill": "Landscaping", "level": "expert", "certified": false}, {"skill": "General Maintenance", "level": "intermediate", "certified": false}]',
 '10:00:00', '18:00:00');
