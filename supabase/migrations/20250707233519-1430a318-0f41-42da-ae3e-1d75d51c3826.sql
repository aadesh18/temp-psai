-- Phase 5: AI-First Automation & Predictive Intelligence Schema
-- Advanced AI decision-making and automation

-- AI Decision Models
CREATE TABLE IF NOT EXISTS ai_decision_models (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  model_name text NOT NULL,
  model_type text NOT NULL, -- 'decision_tree', 'neural_network', 'ensemble', 'rule_based'
  model_version text NOT NULL DEFAULT 'v1.0',
  model_configuration jsonb DEFAULT '{}',
  training_data_sources jsonb DEFAULT '[]',
  performance_metrics jsonb DEFAULT '{}',
  deployment_status text DEFAULT 'development', -- 'development', 'testing', 'production', 'deprecated'
  accuracy_threshold numeric DEFAULT 0.85,
  confidence_threshold numeric DEFAULT 0.80,
  last_training_date timestamp with time zone,
  next_retraining_date timestamp with time zone,
  created_by uuid REFERENCES profiles(id),
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- AI Decision Logs
CREATE TABLE IF NOT EXISTS ai_decision_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  model_id uuid REFERENCES ai_decision_models(id) ON DELETE CASCADE,
  decision_context text NOT NULL, -- 'maintenance_scheduling', 'vendor_assignment', 'priority_routing'
  input_data jsonb NOT NULL DEFAULT '{}',
  decision_output jsonb NOT NULL DEFAULT '{}',
  confidence_score numeric NOT NULL,
  decision_reasoning jsonb DEFAULT '{}',
  human_override boolean DEFAULT false,
  override_reason text,
  feedback_score integer CHECK (feedback_score >= 1 AND feedback_score <= 10),
  outcome_verification text, -- 'correct', 'incorrect', 'partially_correct', 'pending'
  processing_time_ms integer,
  related_entity_type text,
  related_entity_id uuid,
  created_at timestamp with time zone DEFAULT now()
);

-- Predictive Maintenance Schedules
CREATE TABLE IF NOT EXISTS predictive_maintenance_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id text NOT NULL,
  equipment_type text NOT NULL,
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  predicted_failure_date timestamp with time zone,
  recommended_maintenance_date timestamp with time zone NOT NULL,
  maintenance_type text NOT NULL, -- 'preventive', 'corrective', 'emergency', 'routine'
  priority_score integer DEFAULT 5 CHECK (priority_score >= 1 AND priority_score <= 10),
  estimated_cost numeric DEFAULT 0,
  estimated_duration_hours numeric DEFAULT 1,
  risk_assessment jsonb DEFAULT '{}',
  recommended_actions jsonb DEFAULT '[]',
  ai_model_id uuid REFERENCES ai_decision_models(id),
  prediction_confidence numeric DEFAULT 0.5,
  schedule_status text DEFAULT 'pending', -- 'pending', 'scheduled', 'completed', 'cancelled'
  created_by_ai boolean DEFAULT true,
  scheduled_date timestamp with time zone,
  completed_date timestamp with time zone,
  feedback_rating integer CHECK (feedback_rating >= 1 AND feedback_rating <= 5),
  actual_cost numeric,
  actual_duration_hours numeric,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Equipment Health Predictions
CREATE TABLE IF NOT EXISTS equipment_health_predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id text NOT NULL,
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  current_health_score numeric NOT NULL CHECK (current_health_score >= 0 AND current_health_score <= 100),
  predicted_health_7d numeric CHECK (predicted_health_7d >= 0 AND predicted_health_7d <= 100),
  predicted_health_30d numeric CHECK (predicted_health_30d >= 0 AND predicted_health_30d <= 100),
  predicted_health_90d numeric CHECK (predicted_health_90d >= 0 AND predicted_health_90d <= 100),
  risk_factors jsonb DEFAULT '{}',
  sensor_data jsonb DEFAULT '{}',
  maintenance_history jsonb DEFAULT '[]',
  usage_patterns jsonb DEFAULT '{}',
  environmental_factors jsonb DEFAULT '{}',
  degradation_rate numeric DEFAULT 0,
  remaining_useful_life_days integer,
  critical_thresholds jsonb DEFAULT '{}',
  alert_conditions jsonb DEFAULT '[]',
  ai_model_id uuid REFERENCES ai_decision_models(id),
  prediction_accuracy numeric DEFAULT 0.5,
  last_sensor_reading timestamp with time zone,
  next_assessment_date timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Computer Vision Equipment Diagnosis
CREATE TABLE IF NOT EXISTS cv_equipment_diagnosis (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id uuid REFERENCES maintenance_requests(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  equipment_type text NOT NULL,
  diagnosis_results jsonb NOT NULL DEFAULT '{}',
  detected_issues jsonb DEFAULT '[]',
  severity_assessment text DEFAULT 'low', -- 'low', 'medium', 'high', 'critical'
  confidence_score numeric NOT NULL,
  visual_markers jsonb DEFAULT '[]', -- Bounding boxes, annotations
  comparison_images jsonb DEFAULT '[]',
  recommended_actions jsonb DEFAULT '[]',
  parts_identification jsonb DEFAULT '[]',
  wear_analysis jsonb DEFAULT '{}',
  damage_assessment jsonb DEFAULT '{}',
  cv_model_version text DEFAULT 'v1.0',
  processing_time_ms integer,
  human_verification boolean DEFAULT false,
  verification_notes text,
  created_by uuid REFERENCES profiles(id),
  created_at timestamp with time zone DEFAULT now()
);

-- Voice Command Operations
CREATE TABLE IF NOT EXISTS voice_command_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  technician_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  maintenance_request_id uuid REFERENCES maintenance_requests(id) ON DELETE CASCADE,
  session_type text DEFAULT 'field_operations', -- 'field_operations', 'status_update', 'documentation'
  audio_url text,
  transcript text,
  recognized_commands jsonb DEFAULT '[]',
  executed_actions jsonb DEFAULT '[]',
  voice_recognition_confidence numeric DEFAULT 0.5,
  command_processing_confidence numeric DEFAULT 0.5,
  session_duration_seconds integer,
  background_noise_level text DEFAULT 'low', -- 'low', 'medium', 'high'
  language_detected text DEFAULT 'en',
  error_corrections jsonb DEFAULT '[]',
  hands_free_mode boolean DEFAULT true,
  safety_override_used boolean DEFAULT false,
  session_status text DEFAULT 'completed', -- 'active', 'completed', 'error', 'cancelled'
  feedback_rating integer CHECK (feedback_rating >= 1 AND feedback_rating <= 5),
  created_at timestamp with time zone DEFAULT now()
);

-- ML Optimization Results
CREATE TABLE IF NOT EXISTS ml_optimization_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  optimization_type text NOT NULL, -- 'route_optimization', 'resource_allocation', 'scheduling', 'cost_optimization'
  target_entity_type text NOT NULL,
  target_entity_id uuid,
  baseline_metrics jsonb NOT NULL DEFAULT '{}',
  optimized_metrics jsonb NOT NULL DEFAULT '{}',
  improvement_percentage numeric DEFAULT 0,
  optimization_algorithm text NOT NULL,
  algorithm_parameters jsonb DEFAULT '{}',
  constraints jsonb DEFAULT '{}',
  objective_function text,
  convergence_status text DEFAULT 'converged', -- 'converged', 'max_iterations', 'timeout', 'failed'
  iterations_count integer DEFAULT 0,
  processing_time_seconds integer,
  optimization_confidence numeric DEFAULT 0.5,
  implementation_status text DEFAULT 'pending', -- 'pending', 'approved', 'implemented', 'rejected'
  implementation_date timestamp with time zone,
  actual_results jsonb DEFAULT '{}',
  roi_analysis jsonb DEFAULT '{}',
  created_by uuid REFERENCES profiles(id),
  approved_by uuid REFERENCES profiles(id),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- AI Performance Monitoring
CREATE TABLE IF NOT EXISTS ai_performance_monitoring (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  model_id uuid REFERENCES ai_decision_models(id) ON DELETE CASCADE,
  monitoring_period_start timestamp with time zone NOT NULL,
  monitoring_period_end timestamp with time zone NOT NULL,
  decisions_count integer DEFAULT 0,
  accuracy_rate numeric DEFAULT 0,
  precision_rate numeric DEFAULT 0,
  recall_rate numeric DEFAULT 0,
  f1_score numeric DEFAULT 0,
  average_confidence numeric DEFAULT 0,
  false_positive_rate numeric DEFAULT 0,
  false_negative_rate numeric DEFAULT 0,
  drift_detected boolean DEFAULT false,
  drift_severity text DEFAULT 'none', -- 'none', 'low', 'medium', 'high'
  retraining_recommended boolean DEFAULT false,
  performance_trend text DEFAULT 'stable', -- 'improving', 'stable', 'declining'
  alert_triggered boolean DEFAULT false,
  corrective_actions jsonb DEFAULT '[]',
  created_at timestamp with time zone DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE ai_decision_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_decision_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictive_maintenance_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_health_predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cv_equipment_diagnosis ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_command_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ml_optimization_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_performance_monitoring ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- AI Decision Models
CREATE POLICY "Admins can manage AI models" ON ai_decision_models
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Users can view active AI models" ON ai_decision_models
FOR SELECT USING (is_active = true);

-- AI Decision Logs
CREATE POLICY "Admins can view decision logs" ON ai_decision_logs
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "System can create decision logs" ON ai_decision_logs
FOR INSERT WITH CHECK (true);

-- Predictive Maintenance Schedules
CREATE POLICY "Users can view maintenance schedules for their properties" ON predictive_maintenance_schedules
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage maintenance schedules" ON predictive_maintenance_schedules
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Equipment Health Predictions
CREATE POLICY "Users can view equipment health for their properties" ON equipment_health_predictions
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "System can manage equipment health predictions" ON equipment_health_predictions
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]) OR auth.uid() IS NOT NULL);

-- CV Equipment Diagnosis
CREATE POLICY "Users can view CV diagnosis" ON cv_equipment_diagnosis
FOR SELECT USING (created_by = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Technicians can create CV diagnosis" ON cv_equipment_diagnosis
FOR INSERT WITH CHECK (created_by = auth.uid());

-- Voice Command Sessions
CREATE POLICY "Technicians can manage their voice sessions" ON voice_command_sessions
FOR ALL USING (technician_id = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- ML Optimization Results
CREATE POLICY "Users can view optimization results" ON ml_optimization_results
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role, 'vendor_admin'::user_role, 'vendor_manager'::user_role]));

CREATE POLICY "Admins can manage optimization results" ON ml_optimization_results
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- AI Performance Monitoring
CREATE POLICY "Admins can view AI performance" ON ai_performance_monitoring
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "System can create performance monitoring" ON ai_performance_monitoring
FOR INSERT WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_ai_decision_models_type ON ai_decision_models(model_type);
CREATE INDEX IF NOT EXISTS idx_ai_decision_logs_context ON ai_decision_logs(decision_context);
CREATE INDEX IF NOT EXISTS idx_predictive_maintenance_equipment ON predictive_maintenance_schedules(equipment_id);
CREATE INDEX IF NOT EXISTS idx_equipment_health_equipment ON equipment_health_predictions(equipment_id);
CREATE INDEX IF NOT EXISTS idx_cv_diagnosis_equipment ON cv_equipment_diagnosis(equipment_type);
CREATE INDEX IF NOT EXISTS idx_voice_sessions_technician ON voice_command_sessions(technician_id);
CREATE INDEX IF NOT EXISTS idx_ml_optimization_type ON ml_optimization_results(optimization_type);
CREATE INDEX IF NOT EXISTS idx_ai_performance_model ON ai_performance_monitoring(model_id);

-- Update timestamp triggers
CREATE TRIGGER update_ai_decision_models_updated_at
    BEFORE UPDATE ON ai_decision_models
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_predictive_maintenance_schedules_updated_at
    BEFORE UPDATE ON predictive_maintenance_schedules
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_equipment_health_predictions_updated_at
    BEFORE UPDATE ON equipment_health_predictions
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_ml_optimization_results_updated_at
    BEFORE UPDATE ON ml_optimization_results
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();