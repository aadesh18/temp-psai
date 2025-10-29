-- Dual-Vertical Analytics Engine Database Schema

-- Pattern detection for recurring small losses
CREATE TABLE public.loss_patterns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pattern_type TEXT NOT NULL CHECK (pattern_type IN ('location', 'unit', 'vendor', 'incident_type', 'temporal', 'cost_threshold')),
  property_id UUID REFERENCES public.properties(id),
  unit_number TEXT,
  vendor_id UUID REFERENCES public.vendors(id),
  incident_type TEXT,
  pattern_description TEXT NOT NULL,
  occurrence_count INTEGER DEFAULT 1,
  first_detected TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_occurrence TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  severity_score INTEGER DEFAULT 1 CHECK (severity_score BETWEEN 1 AND 10),
  total_cost NUMERIC DEFAULT 0,
  average_cost NUMERIC DEFAULT 0,
  risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'monitoring', 'resolved', 'escalated')),
  intervention_recommended TEXT,
  predicted_next_occurrence TIMESTAMP WITH TIME ZONE,
  confidence_score NUMERIC(3,2) DEFAULT 0.50,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vendor performance correlation tracking
CREATE TABLE public.vendor_performance_patterns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id UUID REFERENCES public.vendors(id) NOT NULL,
  property_id UUID REFERENCES public.properties(id),
  pattern_type TEXT NOT NULL CHECK (pattern_type IN ('repeat_service', 'quality_decline', 'response_time', 'cost_escalation', 'failure_rate')),
  incident_count INTEGER DEFAULT 1,
  time_period_days INTEGER DEFAULT 30,
  performance_trend TEXT DEFAULT 'stable' CHECK (performance_trend IN ('improving', 'stable', 'declining', 'critical')),
  impact_score NUMERIC(3,2) DEFAULT 0.00,
  cost_impact NUMERIC DEFAULT 0,
  recommendation TEXT,
  action_required BOOLEAN DEFAULT false,
  escalation_level INTEGER DEFAULT 0 CHECK (escalation_level BETWEEN 0 AND 3),
  related_loss_pattern_ids UUID[],
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analytics insights and recommendations
CREATE TABLE public.analytics_insights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  insight_type TEXT NOT NULL CHECK (insight_type IN ('pattern_detected', 'cost_anomaly', 'vendor_performance', 'predictive_alert', 'intervention_opportunity')),
  severity TEXT DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  property_id UUID REFERENCES public.properties(id),
  related_entity_type TEXT CHECK (related_entity_type IN ('loss_incident', 'vendor', 'unit', 'building')),
  related_entity_id UUID,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  recommendations TEXT[],
  potential_savings NUMERIC DEFAULT 0,
  confidence_level NUMERIC(3,2) DEFAULT 0.50,
  priority_score INTEGER DEFAULT 1 CHECK (priority_score BETWEEN 1 AND 10),
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'reviewed', 'acted_upon', 'dismissed')),
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pattern detection triggers and rules
CREATE TABLE public.pattern_detection_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_name TEXT NOT NULL,
  rule_type TEXT NOT NULL CHECK (rule_type IN ('frequency', 'cost', 'location', 'vendor', 'temporal')),
  conditions JSONB NOT NULL,
  threshold_values JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  severity_level TEXT DEFAULT 'medium' CHECK (severity_level IN ('low', 'medium', 'high', 'critical')),
  auto_create_tasks BOOLEAN DEFAULT false,
  notification_settings JSONB DEFAULT '{}',
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_loss_patterns_property_id ON public.loss_patterns(property_id);
CREATE INDEX idx_loss_patterns_pattern_type ON public.loss_patterns(pattern_type);
CREATE INDEX idx_loss_patterns_risk_level ON public.loss_patterns(risk_level);
CREATE INDEX idx_loss_patterns_status ON public.loss_patterns(status);
CREATE INDEX idx_loss_patterns_last_occurrence ON public.loss_patterns(last_occurrence);

CREATE INDEX idx_vendor_performance_patterns_vendor_id ON public.vendor_performance_patterns(vendor_id);
CREATE INDEX idx_vendor_performance_patterns_property_id ON public.vendor_performance_patterns(property_id);
CREATE INDEX idx_vendor_performance_patterns_trend ON public.vendor_performance_patterns(performance_trend);

CREATE INDEX idx_analytics_insights_property_id ON public.analytics_insights(property_id);
CREATE INDEX idx_analytics_insights_severity ON public.analytics_insights(severity);
CREATE INDEX idx_analytics_insights_status ON public.analytics_insights(status);
CREATE INDEX idx_analytics_insights_created_at ON public.analytics_insights(created_at);

-- Enable RLS
ALTER TABLE public.loss_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_performance_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pattern_detection_rules ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view patterns for their properties" ON public.loss_patterns
  FOR SELECT USING (property_id IS NULL OR user_has_property_access(property_id));

CREATE POLICY "Admins can manage all patterns" ON public.loss_patterns
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Users can view vendor patterns for their properties" ON public.vendor_performance_patterns
  FOR SELECT USING (property_id IS NULL OR user_has_property_access(property_id));

CREATE POLICY "Admins can manage vendor patterns" ON public.vendor_performance_patterns
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Users can view insights for their properties" ON public.analytics_insights
  FOR SELECT USING (property_id IS NULL OR user_has_property_access(property_id));

CREATE POLICY "Admins can manage insights" ON public.analytics_insights
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Admins can manage detection rules" ON public.pattern_detection_rules
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

-- Triggers for updated_at
CREATE TRIGGER update_loss_patterns_updated_at
  BEFORE UPDATE ON public.loss_patterns
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_vendor_performance_patterns_updated_at
  BEFORE UPDATE ON public.vendor_performance_patterns
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_analytics_insights_updated_at
  BEFORE UPDATE ON public.analytics_insights
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_pattern_detection_rules_updated_at
  BEFORE UPDATE ON public.pattern_detection_rules
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();