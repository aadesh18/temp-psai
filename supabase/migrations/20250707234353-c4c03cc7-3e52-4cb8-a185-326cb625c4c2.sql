-- Phase 6: Mobile-First Field Experience Tables

-- Mobile Device Registration and Capabilities
CREATE TABLE mobile_device_registry (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  device_id TEXT NOT NULL UNIQUE,
  device_type TEXT NOT NULL, -- 'phone', 'tablet', 'wearable'
  device_model TEXT,
  os_version TEXT,
  app_version TEXT,
  capabilities JSONB DEFAULT '{
    "camera": true,
    "gps": true,
    "microphone": true,
    "ar_support": false,
    "nfc": false,
    "offline_storage": true
  }'::jsonb,
  battery_optimization_settings JSONB DEFAULT '{
    "background_sync": true,
    "location_frequency": "balanced",
    "camera_quality": "standard"
  }'::jsonb,
  last_sync_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Voice Commands and Speech Recognition
CREATE TABLE voice_command_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  maintenance_request_id UUID,
  session_type TEXT DEFAULT 'field_operation', -- 'field_operation', 'navigation', 'documentation'
  commands_issued INTEGER DEFAULT 0,
  recognition_accuracy NUMERIC DEFAULT 0.0,
  language_code TEXT DEFAULT 'en-US',
  ambient_noise_level TEXT DEFAULT 'low', -- 'low', 'medium', 'high'
  voice_profile_id UUID,
  session_duration_seconds INTEGER,
  commands_log JSONB DEFAULT '[]'::jsonb,
  errors_encountered JSONB DEFAULT '[]'::jsonb,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  ended_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Computer Vision Equipment Recognition
CREATE TABLE cv_equipment_recognition (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  maintenance_request_id UUID,
  image_url TEXT NOT NULL,
  detected_equipment JSONB DEFAULT '[]'::jsonb, -- Array of detected equipment with confidence scores
  equipment_database_matches JSONB DEFAULT '[]'::jsonb,
  manual_corrections JSONB DEFAULT '[]'::jsonb,
  confidence_score NUMERIC NOT NULL,
  processing_time_ms INTEGER,
  cv_model_version TEXT DEFAULT 'v2.0',
  image_quality_score NUMERIC,
  lighting_conditions TEXT, -- 'excellent', 'good', 'poor', 'inadequate'
  camera_angle TEXT, -- 'optimal', 'suboptimal', 'poor'
  verification_status TEXT DEFAULT 'pending', -- 'pending', 'verified', 'corrected'
  verified_by UUID,
  verified_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- AR Troubleshooting and Guidance
CREATE TABLE ar_guidance_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  maintenance_request_id UUID,
  equipment_type TEXT NOT NULL,
  ar_markers JSONB DEFAULT '[]'::jsonb, -- 3D markers and anchors
  guidance_steps JSONB DEFAULT '[]'::jsonb,
  interaction_logs JSONB DEFAULT '[]'::jsonb,
  expert_assistance_requested BOOLEAN DEFAULT false,
  expert_id UUID,
  remote_assistance_duration_minutes INTEGER,
  success_rating INTEGER, -- 1-5 scale
  completion_percentage NUMERIC DEFAULT 0.0,
  session_recordings JSONB DEFAULT '[]'::jsonb, -- URLs to session recordings
  spatial_tracking_quality TEXT DEFAULT 'good', -- 'excellent', 'good', 'fair', 'poor'
  device_performance_metrics JSONB DEFAULT '{}'::jsonb,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  ended_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- GPS Tracking and Route Optimization
CREATE TABLE field_navigation_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  maintenance_request_id UUID,
  route_type TEXT DEFAULT 'optimal', -- 'optimal', 'fastest', 'shortest', 'custom'
  origin_coordinates JSONB NOT NULL, -- {lat, lng, accuracy}
  destination_coordinates JSONB NOT NULL,
  waypoints JSONB DEFAULT '[]'::jsonb,
  planned_route JSONB, -- Full route data from routing service
  actual_route JSONB, -- GPS tracking points during travel
  estimated_duration_minutes INTEGER,
  actual_duration_minutes INTEGER,
  estimated_distance_miles NUMERIC,
  actual_distance_miles NUMERIC,
  traffic_conditions TEXT, -- 'light', 'moderate', 'heavy', 'severe'
  route_deviations INTEGER DEFAULT 0,
  fuel_efficiency_score NUMERIC,
  arrival_accuracy_meters NUMERIC,
  navigation_provider TEXT DEFAULT 'google_maps',
  offline_navigation_used BOOLEAN DEFAULT false,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Digital Signatures and Documentation
CREATE TABLE digital_signatures (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID NOT NULL,
  signer_name TEXT NOT NULL,
  signer_role TEXT, -- 'tenant', 'property_manager', 'technician', 'supervisor'
  signature_data TEXT NOT NULL, -- Base64 encoded signature image
  signature_metadata JSONB DEFAULT '{}'::jsonb, -- Device info, timestamp, IP, etc.
  document_type TEXT NOT NULL, -- 'work_completion', 'service_agreement', 'inspection_report'
  legal_consent BOOLEAN DEFAULT true,
  witness_name TEXT,
  witness_signature_data TEXT,
  biometric_verification JSONB, -- Future: fingerprint, face recognition data
  signature_quality_score NUMERIC,
  created_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Advanced Photo Documentation with AI Analysis
CREATE TABLE enhanced_job_photos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  maintenance_request_id UUID NOT NULL,
  checklist_item_id UUID,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  photo_category TEXT NOT NULL, -- 'before', 'during', 'after', 'safety', 'quality', 'documentation'
  sequence_number INTEGER DEFAULT 1,
  ai_analysis JSONB DEFAULT '{}'::jsonb, -- AI-detected issues, quality scores, etc.
  manual_annotations JSONB DEFAULT '[]'::jsonb,
  gps_coordinates JSONB, -- {lat, lng, accuracy, altitude}
  camera_metadata JSONB DEFAULT '{}'::jsonb, -- EXIF data, device info
  lighting_analysis JSONB, -- AI analysis of lighting conditions
  composition_score NUMERIC,
  clarity_score NUMERIC,
  relevance_score NUMERIC,
  compliance_verified BOOLEAN DEFAULT false,
  voice_note_url TEXT,
  voice_note_transcript TEXT,
  uploaded_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Offline Sync and Data Management
CREATE TABLE offline_sync_queue (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  device_id TEXT NOT NULL,
  sync_type TEXT NOT NULL, -- 'photo_upload', 'data_sync', 'location_update', 'voice_note'
  payload JSONB NOT NULL,
  related_entity_type TEXT, -- 'maintenance_request', 'photo', 'signature', etc.
  related_entity_id UUID,
  retry_count INTEGER DEFAULT 0,
  max_retries INTEGER DEFAULT 3,
  priority_level INTEGER DEFAULT 1, -- 1=highest, 5=lowest
  sync_status TEXT DEFAULT 'pending', -- 'pending', 'in_progress', 'completed', 'failed'
  error_message TEXT,
  data_size_bytes INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  processed_at TIMESTAMP WITH TIME ZONE
);

-- Enable RLS on all tables
ALTER TABLE mobile_device_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_command_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cv_equipment_recognition ENABLE ROW LEVEL SECURITY;
ALTER TABLE ar_guidance_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE field_navigation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_signatures ENABLE ROW LEVEL SECURITY;
ALTER TABLE enhanced_job_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE offline_sync_queue ENABLE ROW LEVEL SECURITY;

-- RLS Policies for Mobile Device Registry
CREATE POLICY "Users can manage their own devices"
  ON mobile_device_registry
  FOR ALL
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all devices"
  ON mobile_device_registry
  FOR SELECT
  USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- RLS Policies for Voice Commands
CREATE POLICY "Users can manage their voice sessions"
  ON voice_command_sessions
  FOR ALL
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view voice analytics"
  ON voice_command_sessions
  FOR SELECT
  USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- RLS Policies for Computer Vision
CREATE POLICY "Users can create CV recognition data"
  ON cv_equipment_recognition
  FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view their CV data"
  ON cv_equipment_recognition
  FOR SELECT
  USING (user_id = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Experts can verify CV data"
  ON cv_equipment_recognition
  FOR UPDATE
  USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role, 'vendor_admin'::user_role]));

-- RLS Policies for AR Guidance
CREATE POLICY "Users can manage their AR sessions"
  ON ar_guidance_sessions
  FOR ALL
  USING (user_id = auth.uid() OR expert_id = auth.uid());

CREATE POLICY "Admins can view AR analytics"
  ON ar_guidance_sessions
  FOR SELECT
  USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- RLS Policies for Navigation Logs
CREATE POLICY "Users can manage their navigation data"
  ON field_navigation_logs
  FOR ALL
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view navigation analytics"
  ON field_navigation_logs
  FOR SELECT
  USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- RLS Policies for Digital Signatures
CREATE POLICY "Authorized users can create signatures"
  ON digital_signatures
  FOR INSERT
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can view relevant signatures"
  ON digital_signatures
  FOR SELECT
  USING (
    created_by = auth.uid() OR 
    get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]) OR
    EXISTS (
      SELECT 1 FROM maintenance_requests mr 
      WHERE mr.id = digital_signatures.maintenance_request_id 
      AND mr.assigned_to = auth.uid()
    )
  );

-- RLS Policies for Enhanced Photos
CREATE POLICY "Users can upload job photos"
  ON enhanced_job_photos
  FOR INSERT
  WITH CHECK (uploaded_by = auth.uid());

CREATE POLICY "Users can view relevant photos"
  ON enhanced_job_photos
  FOR SELECT
  USING (
    uploaded_by = auth.uid() OR 
    get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]) OR
    EXISTS (
      SELECT 1 FROM maintenance_requests mr 
      WHERE mr.id = enhanced_job_photos.maintenance_request_id 
      AND mr.assigned_to = auth.uid()
    )
  );

-- RLS Policies for Offline Sync
CREATE POLICY "Users can manage their sync queue"
  ON offline_sync_queue
  FOR ALL
  USING (user_id = auth.uid());

CREATE POLICY "System can process sync queue"
  ON offline_sync_queue
  FOR ALL
  USING (true);

-- Indexes for performance
CREATE INDEX idx_mobile_devices_user_active ON mobile_device_registry(user_id, is_active);
CREATE INDEX idx_voice_sessions_user_date ON voice_command_sessions(user_id, created_at);
CREATE INDEX idx_cv_recognition_request ON cv_equipment_recognition(maintenance_request_id);
CREATE INDEX idx_ar_sessions_user_equipment ON ar_guidance_sessions(user_id, equipment_type);
CREATE INDEX idx_navigation_user_date ON field_navigation_logs(user_id, created_at);
CREATE INDEX idx_signatures_request ON digital_signatures(maintenance_request_id);
CREATE INDEX idx_photos_request_category ON enhanced_job_photos(maintenance_request_id, photo_category);
CREATE INDEX idx_sync_queue_status_priority ON offline_sync_queue(sync_status, priority_level, created_at);

-- Update functions for timestamps
CREATE OR REPLACE FUNCTION update_mobile_device_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_mobile_device_updated_at
  BEFORE UPDATE ON mobile_device_registry
  FOR EACH ROW
  EXECUTE FUNCTION update_mobile_device_timestamp();

CREATE TRIGGER update_enhanced_photos_updated_at
  BEFORE UPDATE ON enhanced_job_photos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();