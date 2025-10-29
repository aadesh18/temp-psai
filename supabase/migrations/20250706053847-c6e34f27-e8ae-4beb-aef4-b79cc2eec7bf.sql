-- Platform Integration System for InSITE22 Score Syncing

-- Create platform integrations table
CREATE TABLE IF NOT EXISTS public.platform_integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('vendor', 'property_management')),
  webhook_url TEXT NOT NULL,
  api_key TEXT,
  headers JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  last_sync_at TIMESTAMP WITH TIME ZONE,
  sync_count INTEGER DEFAULT 0,
  error_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create sync logs table
CREATE TABLE IF NOT EXISTS public.insite22_sync_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_tech_id UUID REFERENCES profiles(id) NOT NULL,
  score_data JSONB NOT NULL,
  sync_results JSONB DEFAULT '[]',
  platforms_attempted INTEGER DEFAULT 0,
  platforms_successful INTEGER DEFAULT 0,
  sync_type TEXT DEFAULT 'update',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.platform_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insite22_sync_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for platform_integrations
CREATE POLICY "Admins can manage platform integrations" ON public.platform_integrations
FOR ALL USING (get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager'));

CREATE POLICY "Users can view platform integrations" ON public.platform_integrations
FOR SELECT USING (get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager', 'vendor_tech'));

-- RLS Policies for insite22_sync_logs
CREATE POLICY "System can create sync logs" ON public.insite22_sync_logs
FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view sync logs" ON public.insite22_sync_logs
FOR SELECT USING (get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager'));

CREATE POLICY "Vendor techs can view their sync logs" ON public.insite22_sync_logs
FOR SELECT USING (vendor_tech_id = auth.uid());

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_platform_integrations_type_active ON public.platform_integrations(type, is_active);
CREATE INDEX IF NOT EXISTS idx_insite22_sync_logs_vendor_tech ON public.insite22_sync_logs(vendor_tech_id, created_at DESC);

-- Insert default platform configurations
INSERT INTO public.platform_integrations (name, type, webhook_url, is_active) VALUES
('Vendor Management Platform', 'vendor', 'https://vendor-platform.example.com/webhooks/insite22-scores', true),
('Property Management Platform', 'property_management', 'https://property-mgmt.example.com/api/vendor-scores', true)
ON CONFLICT DO NOTHING;

-- Create trigger to automatically sync scores when they're updated
CREATE OR REPLACE FUNCTION public.trigger_insite22_sync()
RETURNS TRIGGER AS $$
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
$$ LANGUAGE plpgsql;

-- Create trigger on vendor_insite22_scores table
DROP TRIGGER IF EXISTS trigger_insite22_sync_on_score_change ON public.vendor_insite22_scores;
CREATE TRIGGER trigger_insite22_sync_on_score_change
  AFTER INSERT OR UPDATE ON public.vendor_insite22_scores
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_insite22_sync();