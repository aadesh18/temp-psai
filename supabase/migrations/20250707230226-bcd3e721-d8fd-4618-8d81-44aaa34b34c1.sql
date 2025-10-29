-- Phase 2: Predictive Analytics Engine Schema
-- Equipment failure prediction models
CREATE TABLE IF NOT EXISTS equipment_failure_predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  equipment_type text NOT NULL,
  equipment_id text NOT NULL,
  failure_probability numeric NOT NULL CHECK (failure_probability >= 0 AND failure_probability <= 1),
  predicted_failure_date timestamp with time zone,
  confidence_score numeric NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 1),
  factors jsonb DEFAULT '{}',
  maintenance_history jsonb DEFAULT '[]',
  cost_impact_estimate numeric DEFAULT 0,
  recommended_actions text[],
  model_version text DEFAULT 'v1.0',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Maintenance cost optimization
CREATE TABLE IF NOT EXISTS maintenance_cost_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  analysis_period_start date NOT NULL,
  analysis_period_end date NOT NULL,
  total_maintenance_cost numeric DEFAULT 0,
  predicted_cost_next_period numeric DEFAULT 0,
  cost_optimization_opportunities jsonb DEFAULT '[]',
  seasonal_patterns jsonb DEFAULT '{}',
  vendor_cost_analysis jsonb DEFAULT '{}',
  equipment_cost_breakdown jsonb DEFAULT '{}',
  roi_projections jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Tenant satisfaction correlation
CREATE TABLE IF NOT EXISTS tenant_satisfaction_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  analysis_date date NOT NULL,
  overall_satisfaction_score numeric DEFAULT 0,
  maintenance_response_correlation numeric DEFAULT 0,
  communication_satisfaction_score numeric DEFAULT 0,
  resolution_time_correlation numeric DEFAULT 0,
  factors_analysis jsonb DEFAULT '{}',
  improvement_recommendations text[],
  trend_direction text DEFAULT 'stable',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Resource allocation optimization
CREATE TABLE IF NOT EXISTS resource_allocation_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_date date NOT NULL,
  team_utilization_rates jsonb DEFAULT '{}',
  workload_distribution jsonb DEFAULT '{}',
  efficiency_scores jsonb DEFAULT '{}',
  bottleneck_analysis jsonb DEFAULT '{}',
  optimization_recommendations jsonb DEFAULT '[]',
  seasonal_adjustments jsonb DEFAULT '{}',
  cost_per_completion numeric DEFAULT 0,
  productivity_metrics jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Seasonal maintenance planning
CREATE TABLE IF NOT EXISTS seasonal_maintenance_patterns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  season text NOT NULL CHECK (season IN ('spring', 'summer', 'fall', 'winter')),
  equipment_type text NOT NULL,
  maintenance_frequency integer DEFAULT 1,
  optimal_timing jsonb DEFAULT '{}',
  weather_correlations jsonb DEFAULT '{}',
  cost_patterns jsonb DEFAULT '{}',
  failure_patterns jsonb DEFAULT '{}',
  recommended_schedule jsonb DEFAULT '[]',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Predictive analytics insights
CREATE TABLE IF NOT EXISTS predictive_insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  insight_type text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  severity text DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  confidence_score numeric NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 1),
  potential_cost_impact numeric DEFAULT 0,
  potential_savings numeric DEFAULT 0,
  recommended_actions jsonb DEFAULT '[]',
  data_sources text[],
  expires_at timestamp with time zone,
  acknowledged_at timestamp with time zone,
  acknowledged_by uuid,
  implemented_at timestamp with time zone,
  actual_outcome jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- AI model performance tracking
CREATE TABLE IF NOT EXISTS ai_model_performance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  model_name text NOT NULL,
  model_version text NOT NULL,
  prediction_type text NOT NULL,
  accuracy_score numeric,
  precision_score numeric,
  recall_score numeric,
  f1_score numeric,
  training_data_size integer,
  evaluation_date timestamp with time zone DEFAULT now(),
  performance_metrics jsonb DEFAULT '{}',
  model_parameters jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE equipment_failure_predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_cost_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_satisfaction_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_allocation_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE seasonal_maintenance_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictive_insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_model_performance ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Equipment failure predictions
CREATE POLICY "Users can view predictions for their properties" ON equipment_failure_predictions
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage predictions" ON equipment_failure_predictions
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Maintenance cost analytics
CREATE POLICY "Users can view cost analytics for their properties" ON maintenance_cost_analytics
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage cost analytics" ON maintenance_cost_analytics
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Tenant satisfaction analytics
CREATE POLICY "Users can view satisfaction analytics for their properties" ON tenant_satisfaction_analytics
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage satisfaction analytics" ON tenant_satisfaction_analytics
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Resource allocation analytics
CREATE POLICY "Admins can view resource analytics" ON resource_allocation_analytics
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage resource analytics" ON resource_allocation_analytics
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Seasonal maintenance patterns
CREATE POLICY "Users can view seasonal patterns for their properties" ON seasonal_maintenance_patterns
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage seasonal patterns" ON seasonal_maintenance_patterns
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Predictive insights
CREATE POLICY "Users can view insights for their properties" ON predictive_insights
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage insights" ON predictive_insights
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- AI model performance
CREATE POLICY "Admins can view model performance" ON ai_model_performance
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "System can manage model performance" ON ai_model_performance
FOR ALL USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_equipment_predictions_property ON equipment_failure_predictions(property_id);
CREATE INDEX IF NOT EXISTS idx_equipment_predictions_date ON equipment_failure_predictions(predicted_failure_date);
CREATE INDEX IF NOT EXISTS idx_maintenance_cost_property ON maintenance_cost_analytics(property_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_cost_period ON maintenance_cost_analytics(analysis_period_start, analysis_period_end);
CREATE INDEX IF NOT EXISTS idx_satisfaction_property ON tenant_satisfaction_analytics(property_id);
CREATE INDEX IF NOT EXISTS idx_satisfaction_date ON tenant_satisfaction_analytics(analysis_date);
CREATE INDEX IF NOT EXISTS idx_seasonal_patterns_property ON seasonal_maintenance_patterns(property_id);
CREATE INDEX IF NOT EXISTS idx_seasonal_patterns_season ON seasonal_maintenance_patterns(season);
CREATE INDEX IF NOT EXISTS idx_predictive_insights_property ON predictive_insights(property_id);
CREATE INDEX IF NOT EXISTS idx_predictive_insights_type ON predictive_insights(insight_type);

-- Update timestamp triggers
CREATE TRIGGER update_equipment_predictions_updated_at
    BEFORE UPDATE ON equipment_failure_predictions
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_maintenance_cost_updated_at
    BEFORE UPDATE ON maintenance_cost_analytics
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_satisfaction_updated_at
    BEFORE UPDATE ON tenant_satisfaction_analytics
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_resource_allocation_updated_at
    BEFORE UPDATE ON resource_allocation_analytics
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_predictive_insights_updated_at
    BEFORE UPDATE ON predictive_insights
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();