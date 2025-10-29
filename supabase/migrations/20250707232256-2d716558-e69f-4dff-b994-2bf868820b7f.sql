-- Phase 4: Economic Intelligence Engine Schema
-- Dynamic pricing and profit optimization for vendors
CREATE TABLE IF NOT EXISTS vendor_pricing_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  service_type text NOT NULL,
  market_rate numeric NOT NULL,
  recommended_rate numeric NOT NULL,
  profit_margin_percentage numeric,
  demand_score numeric DEFAULT 0,
  competition_factor numeric DEFAULT 1.0,
  seasonal_adjustment numeric DEFAULT 1.0,
  region text,
  last_updated timestamp with time zone DEFAULT now(),
  pricing_confidence numeric DEFAULT 0.5,
  historical_performance jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Economic performance tracking
CREATE TABLE IF NOT EXISTS vendor_economic_performance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  period_start timestamp with time zone NOT NULL,
  period_end timestamp with time zone NOT NULL,
  total_revenue numeric DEFAULT 0,
  total_jobs integer DEFAULT 0,
  average_job_value numeric DEFAULT 0,
  profit_margin numeric DEFAULT 0,
  efficiency_score numeric DEFAULT 0,
  customer_satisfaction_impact numeric DEFAULT 0,
  market_share_percentage numeric DEFAULT 0,
  cost_per_job numeric DEFAULT 0,
  revenue_growth_rate numeric DEFAULT 0,
  benchmarking_data jsonb DEFAULT '{}',
  optimization_suggestions jsonb DEFAULT '[]',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Market intelligence data
CREATE TABLE IF NOT EXISTS market_intelligence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  region text NOT NULL,
  service_category text NOT NULL,
  market_size_estimate numeric,
  average_pricing numeric,
  demand_trends jsonb DEFAULT '{}',
  seasonal_patterns jsonb DEFAULT '{}',
  competition_analysis jsonb DEFAULT '{}',
  growth_projections jsonb DEFAULT '{}',
  regulatory_factors jsonb DEFAULT '[]',
  economic_indicators jsonb DEFAULT '{}',
  last_analysis_date timestamp with time zone DEFAULT now(),
  data_sources jsonb DEFAULT '[]',
  confidence_level numeric DEFAULT 0.7,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Cost optimization recommendations
CREATE TABLE IF NOT EXISTS cost_optimization_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  target_entity_type text NOT NULL, -- vendor, property, maintenance_request
  target_entity_id uuid NOT NULL,
  recommendation_type text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  potential_savings numeric DEFAULT 0,
  implementation_effort text DEFAULT 'medium',
  priority_score integer DEFAULT 1 CHECK (priority_score >= 1 AND priority_score <= 10),
  estimated_roi numeric DEFAULT 0,
  implementation_timeline text,
  status text DEFAULT 'new',
  created_by_ai boolean DEFAULT true,
  ai_confidence numeric DEFAULT 0.5,
  supporting_data jsonb DEFAULT '{}',
  implementation_notes text,
  reviewed_by uuid REFERENCES profiles(id),
  reviewed_at timestamp with time zone,
  implemented_at timestamp with time zone,
  actual_savings numeric,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Profit optimization tracking
CREATE TABLE IF NOT EXISTS profit_optimization_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  session_type text DEFAULT 'pricing_optimization',
  optimization_goals jsonb DEFAULT '{}',
  current_metrics jsonb DEFAULT '{}',
  recommended_changes jsonb DEFAULT '{}',
  projected_impact jsonb DEFAULT '{}',
  implementation_status text DEFAULT 'pending',
  session_results jsonb DEFAULT '{}',
  ai_algorithm_version text DEFAULT 'v1.0',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE vendor_pricing_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendor_economic_performance ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_intelligence ENABLE ROW LEVEL SECURITY;
ALTER TABLE cost_optimization_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profit_optimization_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Vendor Pricing Analytics
CREATE POLICY "Vendors can view their own pricing analytics" ON vendor_pricing_analytics
FOR SELECT USING (vendor_id = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage pricing analytics" ON vendor_pricing_analytics
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Vendor Economic Performance
CREATE POLICY "Vendors can view their economic performance" ON vendor_economic_performance
FOR SELECT USING (vendor_id = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage economic performance" ON vendor_economic_performance
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Market Intelligence
CREATE POLICY "Authenticated users can view market intelligence" ON market_intelligence
FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can manage market intelligence" ON market_intelligence
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Cost Optimization Recommendations
CREATE POLICY "Users can view relevant recommendations" ON cost_optimization_recommendations
FOR SELECT USING (
  (target_entity_type = 'vendor' AND target_entity_id = auth.uid()) OR
  get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Admins can manage recommendations" ON cost_optimization_recommendations
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Profit Optimization Sessions
CREATE POLICY "Vendors can view their optimization sessions" ON profit_optimization_sessions
FOR SELECT USING (vendor_id = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Vendors can create optimization sessions" ON profit_optimization_sessions
FOR INSERT WITH CHECK (vendor_id = auth.uid());

CREATE POLICY "Vendors can update their sessions" ON profit_optimization_sessions
FOR UPDATE USING (vendor_id = auth.uid());

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_vendor_pricing_vendor ON vendor_pricing_analytics(vendor_id);
CREATE INDEX IF NOT EXISTS idx_vendor_pricing_service ON vendor_pricing_analytics(service_type);
CREATE INDEX IF NOT EXISTS idx_economic_performance_vendor ON vendor_economic_performance(vendor_id);
CREATE INDEX IF NOT EXISTS idx_economic_performance_period ON vendor_economic_performance(period_start, period_end);
CREATE INDEX IF NOT EXISTS idx_market_intelligence_region ON market_intelligence(region);
CREATE INDEX IF NOT EXISTS idx_cost_optimization_target ON cost_optimization_recommendations(target_entity_type, target_entity_id);
CREATE INDEX IF NOT EXISTS idx_profit_optimization_vendor ON profit_optimization_sessions(vendor_id);

-- Update timestamp triggers
CREATE TRIGGER update_vendor_pricing_analytics_updated_at
    BEFORE UPDATE ON vendor_pricing_analytics
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_vendor_economic_performance_updated_at
    BEFORE UPDATE ON vendor_economic_performance
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_market_intelligence_updated_at
    BEFORE UPDATE ON market_intelligence
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_cost_optimization_recommendations_updated_at
    BEFORE UPDATE ON cost_optimization_recommendations
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_profit_optimization_sessions_updated_at
    BEFORE UPDATE ON profit_optimization_sessions
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();