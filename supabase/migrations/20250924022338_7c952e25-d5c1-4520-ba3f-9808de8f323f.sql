-- Fix Function Search Path Mutable security issue
-- Update all user-defined functions to have proper search_path settings

-- Fix SECURITY DEFINER functions first (highest priority)
CREATE OR REPLACE FUNCTION public.get_user_vendorshield_company_id()
 RETURNS uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path = public
AS $function$
  SELECT vendorshield_company_id 
  FROM vendorshield_profiles 
  WHERE user_id = auth.uid() 
  LIMIT 1;
$function$;

CREATE OR REPLACE FUNCTION public.is_vendorshield_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path = public
AS $function$
  SELECT EXISTS(
    SELECT 1 FROM vendorshield_profiles 
    WHERE user_id = auth.uid() 
    AND role IN ('vendorshield_company_admin', 'vendorshield_company_manager')
  );
$function$;

CREATE OR REPLACE FUNCTION public.get_current_user_role()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path = public
AS $function$
  SELECT role FROM profiles WHERE id = auth.uid();
$function$;

CREATE OR REPLACE FUNCTION public.calculate_vendor_insite22_score(tech_id uuid, calculation_date date DEFAULT CURRENT_DATE)
 RETURNS numeric
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = public
AS $function$
DECLARE
  total_score NUMERIC := 0;
BEGIN
  -- Initialize or get existing score record
  INSERT INTO vendor_insite22_scores (vendor_tech_id, score_date)
  VALUES (tech_id, calculation_date)
  ON CONFLICT (vendor_tech_id, score_date) DO NOTHING;
  
  -- Calculate performance-based scores from time tracking and job completion
  -- Attendance rate (based on time tracking)
  UPDATE vendor_insite22_scores 
  SET attendance_rate_score = LEAST(10, (
    SELECT COUNT(*) * 2 
    FROM vendor_time_entries 
    WHERE vendor_tech_id = tech_id 
    AND entry_type = 'clock_in' 
    AND DATE(timestamp) >= calculation_date - INTERVAL '7 days'
  )) 
  WHERE vendor_tech_id = tech_id AND score_date = calculation_date;
  
  -- Customer satisfaction (from ratings)
  UPDATE vendor_insite22_scores 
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
  FROM vendor_insite22_scores 
  WHERE vendor_tech_id = tech_id AND score_date = calculation_date;
  
  -- Update overall score
  UPDATE vendor_insite22_scores 
  SET overall_score = total_score, updated_at = now()
  WHERE vendor_tech_id = tech_id AND score_date = calculation_date;
  
  RETURN total_score;
END;
$function$;

-- Fix other user-defined functions
CREATE OR REPLACE FUNCTION public.user_has_property_access(property_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path = public
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM property_assignments 
    WHERE property_id = $1 AND user_id = auth.uid()
  ) OR get_current_user_role() IN ('admin', 'manager');
$function$;

CREATE OR REPLACE FUNCTION public.calculate_insurance_risk_score(p_property_id uuid, p_structural_score integer DEFAULT 75, p_environmental_score integer DEFAULT 75, p_maintenance_score integer DEFAULT 75, p_compliance_score integer DEFAULT 75)
 RETURNS integer
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
DECLARE
  weighted_score NUMERIC;
  final_score INTEGER;
  platform_bonus INTEGER := 0;
  existing_record RECORD;
BEGIN
  -- Calculate weighted score based on category weights
  -- Structural: 40%, Environmental: 35%, Maintenance: 20%, Compliance: 5%
  weighted_score := (p_structural_score * 0.40) + 
                   (p_environmental_score * 0.35) + 
                   (p_maintenance_score * 0.20) + 
                   (p_compliance_score * 0.05);
  
  -- Convert to 300-850 scale (like FICO)
  -- 0-100 weighted score maps to 300-850 range
  final_score := 300 + ROUND((weighted_score / 100.0) * 550);
  
  -- Check for platform bonus (new properties get +75 points initially)
  SELECT * INTO existing_record 
  FROM insurance_risk_scores 
  WHERE property_id = p_property_id 
  ORDER BY created_at DESC 
  LIMIT 1;
  
  -- Apply platform bonus for new properties
  IF existing_record IS NULL THEN
    platform_bonus := 75;
  ELSIF existing_record.platform_bonus_applied AND existing_record.platform_join_date IS NOT NULL THEN
    -- Gradual decay of platform bonus over 12 months
    DECLARE
      months_since_join INTEGER;
      decay_factor NUMERIC;
    BEGIN
      months_since_join := EXTRACT(MONTH FROM AGE(NOW(), existing_record.platform_join_date));
      IF months_since_join < 12 THEN
        decay_factor := (12 - months_since_join) / 12.0;
        platform_bonus := ROUND(75 * decay_factor);
      END IF;
    END;
  END IF;
  
  -- Apply bonus and ensure within valid range
  final_score := final_score + platform_bonus;
  final_score := GREATEST(300, LEAST(850, final_score));
  
  RETURN final_score;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_premium_adjustment_percentage(risk_score integer)
 RETURNS numeric
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
BEGIN
  CASE 
    WHEN risk_score >= 800 THEN RETURN -25.0; -- 25% discount
    WHEN risk_score >= 700 THEN RETURN -15.0; -- 15% discount
    WHEN risk_score >= 600 THEN RETURN 0.0;   -- Standard premium
    WHEN risk_score >= 500 THEN RETURN 20.0;  -- 20% increase
    ELSE RETURN 40.0; -- 40% increase for high risk
  END CASE;
END;
$function$;

-- Fix trigger functions
CREATE OR REPLACE FUNCTION public.assign_work_order_number()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
BEGIN
    IF NEW.work_order_number IS NULL THEN
        NEW.work_order_number := generate_work_order_number();
    END IF;
    RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.generate_work_order_number()
 RETURNS text
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
DECLARE
    current_year INTEGER;
    next_number INTEGER;
    work_order_number TEXT;
BEGIN
    -- Get current year
    current_year := EXTRACT(YEAR FROM CURRENT_DATE);
    
    -- Get the next sequential number for this year
    SELECT COALESCE(MAX(CAST(SUBSTRING(work_order_number FROM 9) AS INTEGER)), 0) + 1
    INTO next_number
    FROM maintenance_requests 
    WHERE work_order_number LIKE 'WO-' || current_year || '-%';
    
    -- Format as WO-YYYY-NNNN
    work_order_number := 'WO-' || current_year || '-' || LPAD(next_number::TEXT, 4, '0');
    
    RETURN work_order_number;
END;
$function$;

CREATE OR REPLACE FUNCTION public.create_emergency_alert()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
BEGIN
  -- Create alert for urgent or emergency priority jobs
  IF NEW.priority IN ('urgent') OR NEW.category = 'emergency' THEN
    INSERT INTO emergency_job_alerts (
      maintenance_request_id,
      alert_type,
      metadata
    ) VALUES (
      NEW.id,
      CASE WHEN NEW.category = 'emergency' THEN 'emergency' ELSE 'urgent' END,
      jsonb_build_object(
        'property_id', NEW.property_id,
        'title', NEW.title,
        'priority', NEW.priority,
        'category', NEW.category
      )
    );
  END IF;
  
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.handle_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.handle_updated_at_translations()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.update_mobile_device_timestamp()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.update_enhanced_photos_timestamp()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.trigger_insite22_sync()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = public
AS $function$
DECLARE
  score_payload JSONB;
BEGIN  
  -- Only trigger sync if overall_score actually changed
  IF OLD IS NULL OR NEW.overall_score != OLD.overall_score OR NEW.updated_at > OLD.updated_at THEN
    
    -- Prepare score data for sync
    score_payload := jsonb_build_object(
      'overall_score', NEW.overall_score,
      'trend_direction', NEW.trend_direction,
      'score_date', NEW.score_date,
      'jobs_completed_count', NEW.jobs_completed_count,
      'customer_ratings_count', NEW.customer_ratings_count,
      'customer_satisfaction_score', NEW.customer_satisfaction_score,
      'attendance_rate_score', NEW.attendance_rate_score,
      'service_quality_rating_score', NEW.service_quality_rating_score,
      'professionalism_in_communication_score', NEW.professionalism_in_communication_score
    );
    
    -- Call the sync edge function asynchronously
    -- Note: This is a simplified approach - in production you'd use pg_net or a job queue
    PERFORM pg_notify(
      'insite22_score_updated',
      jsonb_build_object(
        'vendor_tech_id', NEW.vendor_tech_id,
        'score_data', score_payload,
        'sync_type', CASE WHEN OLD IS NULL THEN 'create' ELSE 'update' END
      )::text
    );
  END IF;
  
  RETURN NEW;
END;
$function$;