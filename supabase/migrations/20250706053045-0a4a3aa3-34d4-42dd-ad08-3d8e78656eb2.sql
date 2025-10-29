-- InSITE22 Score Integration for Vendor Technicians

-- Create vendor InSITE22 scores table
CREATE TABLE IF NOT EXISTS public.vendor_insite22_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  overall_score NUMERIC NOT NULL DEFAULT 0,
  score_date DATE NOT NULL DEFAULT CURRENT_DATE,
  
  -- Performance Metrics (1-7)
  response_time_score NUMERIC DEFAULT 0,
  resolution_time_score NUMERIC DEFAULT 0,
  service_completion_time_score NUMERIC DEFAULT 0,
  on_time_arrival_score NUMERIC DEFAULT 0,
  attendance_rate_score NUMERIC DEFAULT 0,
  downtime_score NUMERIC DEFAULT 0,
  first_time_fix_rate_score NUMERIC DEFAULT 0,
  
  -- Customer Feedback Metrics (8-16)
  customer_satisfaction_score NUMERIC DEFAULT 0,
  net_promoter_score NUMERIC DEFAULT 0,
  clarity_of_communication_score NUMERIC DEFAULT 0,
  professionalism_in_communication_score NUMERIC DEFAULT 0,
  ease_of_scheduling_score NUMERIC DEFAULT 0,
  follow_up_and_feedback_loop_score NUMERIC DEFAULT 0,
  service_quality_rating_score NUMERIC DEFAULT 0,
  cost_transparency_score NUMERIC DEFAULT 0,
  customer_effort_score NUMERIC DEFAULT 0,
  
  -- System Analytics (17-22)
  feedback_collection_rate_score NUMERIC DEFAULT 0,
  issue_escalation_rate_score NUMERIC DEFAULT 0,
  positive_experience_rate_score NUMERIC DEFAULT 0,
  complaint_resolution_time_score NUMERIC DEFAULT 0,
  regular_status_updates_score NUMERIC DEFAULT 0,
  service_availability_score NUMERIC DEFAULT 0,
  
  trend_direction TEXT DEFAULT 'stable' CHECK (trend_direction IN ('improving', 'declining', 'stable')),
  jobs_completed_count INTEGER DEFAULT 0,
  customer_ratings_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  
  UNIQUE(vendor_tech_id, score_date)
);

-- Create vendor performance tracking table
CREATE TABLE IF NOT EXISTS public.vendor_performance_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  maintenance_request_id UUID REFERENCES maintenance_requests(id),
  metric_type TEXT NOT NULL,
  metric_value NUMERIC NOT NULL,
  recorded_date DATE DEFAULT CURRENT_DATE,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.vendor_insite22_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_performance_metrics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendor_insite22_scores
CREATE POLICY "Vendor techs can view their own scores" ON public.vendor_insite22_scores
FOR SELECT USING (vendor_tech_id = auth.uid());

CREATE POLICY "System can manage scores" ON public.vendor_insite22_scores
FOR ALL USING (true);

CREATE POLICY "Managers can view all scores" ON public.vendor_insite22_scores
FOR SELECT USING (get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager'));

-- RLS Policies for vendor_performance_metrics
CREATE POLICY "Vendor techs can view their own metrics" ON public.vendor_performance_metrics
FOR SELECT USING (vendor_tech_id = auth.uid());

CREATE POLICY "System can manage metrics" ON public.vendor_performance_metrics
FOR ALL USING (true);

CREATE POLICY "Managers can view all metrics" ON public.vendor_performance_metrics
FOR SELECT USING (get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager'));

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_vendor_insite22_scores_tech_date ON public.vendor_insite22_scores(vendor_tech_id, score_date DESC);
CREATE INDEX IF NOT EXISTS idx_vendor_performance_metrics_tech_date ON public.vendor_performance_metrics(vendor_tech_id, recorded_date DESC);

-- Create function to update InSITE22 scores
CREATE OR REPLACE FUNCTION public.calculate_vendor_insite22_score(tech_id UUID, calculation_date DATE DEFAULT CURRENT_DATE)
RETURNS NUMERIC AS $$
DECLARE
  score_record RECORD;
  total_score NUMERIC := 0;
  metric_count INTEGER := 0;
BEGIN
  -- Initialize or get existing score record
  INSERT INTO public.vendor_insite22_scores (vendor_tech_id, score_date)
  VALUES (tech_id, calculation_date)
  ON CONFLICT (vendor_tech_id, score_date) DO NOTHING;
  
  -- Calculate performance-based scores from time tracking and job completion
  -- This is a simplified calculation - in production, this would be more complex
  
  -- Attendance rate (based on time tracking)
  UPDATE public.vendor_insite22_scores 
  SET attendance_rate_score = LEAST(10, (
    SELECT COUNT(*) * 2 
    FROM vendor_time_entries 
    WHERE vendor_tech_id = tech_id 
    AND entry_type = 'clock_in' 
    AND DATE(timestamp) >= calculation_date - INTERVAL '7 days'
  )) 
  WHERE vendor_tech_id = tech_id AND score_date = calculation_date;
  
  -- Customer satisfaction (from ratings)
  UPDATE public.vendor_insite22_scores 
  SET customer_satisfaction_score = COALESCE((
    SELECT AVG(overall_rating) 
    FROM customer_ratings cr
    JOIN maintenance_teams mt ON cr.team_member_id = mt.id
    WHERE mt.user_id = tech_id
    AND cr.created_at >= calculation_date - INTERVAL '30 days'
  ), 5.0)
  WHERE vendor_tech_id = tech_id AND score_date = calculation_date;
  
  -- Calculate overall score as average of all metrics
  SELECT 
    (response_time_score + resolution_time_score + service_completion_time_score + 
     on_time_arrival_score + attendance_rate_score + downtime_score + first_time_fix_rate_score +
     customer_satisfaction_score + net_promoter_score + clarity_of_communication_score +
     professionalism_in_communication_score + ease_of_scheduling_score + follow_up_and_feedback_loop_score +
     service_quality_rating_score + cost_transparency_score + customer_effort_score +
     feedback_collection_rate_score + issue_escalation_rate_score + positive_experience_rate_score +
     complaint_resolution_time_score + regular_status_updates_score + service_availability_score) / 22.0
  INTO total_score
  FROM public.vendor_insite22_scores 
  WHERE vendor_tech_id = tech_id AND score_date = calculation_date;
  
  -- Update overall score
  UPDATE public.vendor_insite22_scores 
  SET overall_score = total_score, updated_at = now()
  WHERE vendor_tech_id = tech_id AND score_date = calculation_date;
  
  RETURN total_score;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Insert sample data for demo
INSERT INTO public.vendor_insite22_scores (
  vendor_tech_id, 
  overall_score, 
  customer_satisfaction_score, 
  attendance_rate_score,
  service_quality_rating_score,
  professionalism_in_communication_score
) VALUES (
  'e8b4c2d1-3f9a-4b7e-8c5d-2f1a6b9c3e4d', 
  8.7, 
  9.2, 
  8.5, 
  8.8, 
  9.0
) ON CONFLICT (vendor_tech_id, score_date) DO UPDATE SET
  overall_score = EXCLUDED.overall_score,
  customer_satisfaction_score = EXCLUDED.customer_satisfaction_score,
  attendance_rate_score = EXCLUDED.attendance_rate_score,
  service_quality_rating_score = EXCLUDED.service_quality_rating_score,
  professionalism_in_communication_score = EXCLUDED.professionalism_in_communication_score;