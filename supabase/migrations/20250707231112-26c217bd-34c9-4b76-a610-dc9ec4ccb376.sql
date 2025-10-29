-- Phase 3: Advanced Integration Schema
-- IoT sensor integration for real-time monitoring
CREATE TABLE IF NOT EXISTS iot_sensors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  sensor_type text NOT NULL,
  sensor_id text NOT NULL UNIQUE,
  location_description text,
  equipment_id text,
  manufacturer text,
  model text,
  installation_date timestamp with time zone DEFAULT now(),
  last_reading_at timestamp with time zone,
  battery_level numeric CHECK (battery_level >= 0 AND battery_level <= 100),
  signal_strength numeric,
  is_active boolean DEFAULT true,
  calibration_data jsonb DEFAULT '{}',
  alert_thresholds jsonb DEFAULT '{}',
  metadata jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- IoT sensor readings
CREATE TABLE IF NOT EXISTS iot_sensor_readings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sensor_id uuid REFERENCES iot_sensors(id) ON DELETE CASCADE,
  reading_type text NOT NULL,
  value numeric NOT NULL,
  unit text,
  quality_score numeric DEFAULT 1.0 CHECK (quality_score >= 0 AND quality_score <= 1),
  anomaly_detected boolean DEFAULT false,
  anomaly_confidence numeric,
  raw_data jsonb,
  processed_data jsonb,
  timestamp timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now()
);

-- Smart home integration
CREATE TABLE IF NOT EXISTS smart_home_devices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  device_type text NOT NULL,
  device_id text NOT NULL,
  device_name text NOT NULL,
  manufacturer text,
  model text,
  firmware_version text,
  protocol text, -- zigbee, zwave, wifi, etc
  hub_id text,
  location text,
  capabilities jsonb DEFAULT '[]',
  current_state jsonb DEFAULT '{}',
  last_communication_at timestamp with time zone,
  is_online boolean DEFAULT false,
  integration_status text DEFAULT 'pending',
  api_credentials jsonb DEFAULT '{}',
  metadata jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Voice assistant commands and responses
CREATE TABLE IF NOT EXISTS voice_commands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  maintenance_request_id uuid REFERENCES maintenance_requests(id),
  command_text text NOT NULL,
  intent text,
  entities jsonb DEFAULT '{}',
  confidence_score numeric,
  response_text text,
  action_taken text,
  success boolean DEFAULT false,
  processing_time_ms integer,
  language_code text DEFAULT 'en',
  audio_file_url text,
  transcript_metadata jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now()
);

-- AR/VR troubleshooting sessions
CREATE TABLE IF NOT EXISTS ar_troubleshooting_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id uuid REFERENCES maintenance_requests(id),
  technician_id uuid REFERENCES auth.users(id),
  expert_id uuid REFERENCES auth.users(id),
  session_type text DEFAULT 'ar_guidance', -- ar_guidance, vr_training, remote_assistance
  status text DEFAULT 'active',
  equipment_type text,
  problem_description text,
  ar_markers jsonb DEFAULT '[]',
  instruction_steps jsonb DEFAULT '[]',
  session_recording_url text,
  annotations jsonb DEFAULT '[]',
  success_rating integer CHECK (success_rating >= 1 AND success_rating <= 5),
  duration_minutes integer,
  started_at timestamp with time zone DEFAULT now(),
  ended_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now()
);

-- Advanced mobile capabilities tracking
CREATE TABLE IF NOT EXISTS mobile_capabilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  device_info jsonb DEFAULT '{}',
  camera_capabilities jsonb DEFAULT '{}',
  ar_support boolean DEFAULT false,
  gps_accuracy_meters numeric,
  offline_sync_enabled boolean DEFAULT false,
  last_sync_at timestamp with time zone,
  app_version text,
  os_version text,
  performance_metrics jsonb DEFAULT '{}',
  feature_usage_stats jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Integration status tracking
CREATE TABLE IF NOT EXISTS integration_status (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  integration_type text NOT NULL, -- iot, smart_home, voice, ar_vr
  provider text,
  status text DEFAULT 'pending', -- pending, active, error, disabled
  configuration jsonb DEFAULT '{}',
  last_sync_at timestamp with time zone,
  error_details text,
  sync_frequency_minutes integer DEFAULT 5,
  data_retention_days integer DEFAULT 90,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE iot_sensors ENABLE ROW LEVEL SECURITY;
ALTER TABLE iot_sensor_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE smart_home_devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_commands ENABLE ROW LEVEL SECURITY;
ALTER TABLE ar_troubleshooting_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE mobile_capabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE integration_status ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- IoT Sensors
CREATE POLICY "Users can view sensors for their properties" ON iot_sensors
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage sensors" ON iot_sensors
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- IoT Sensor Readings
CREATE POLICY "Users can view sensor readings" ON iot_sensor_readings
FOR SELECT USING (EXISTS (
  SELECT 1 FROM iot_sensors s 
  WHERE s.id = iot_sensor_readings.sensor_id 
  AND (user_has_property_access(s.property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]))
));

CREATE POLICY "System can create sensor readings" ON iot_sensor_readings
FOR INSERT WITH CHECK (true);

-- Smart Home Devices
CREATE POLICY "Users can view smart devices for their properties" ON smart_home_devices
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage smart devices" ON smart_home_devices
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Voice Commands
CREATE POLICY "Users can manage their voice commands" ON voice_commands
FOR ALL USING (user_id = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- AR Troubleshooting Sessions
CREATE POLICY "Session participants can view sessions" ON ar_troubleshooting_sessions
FOR SELECT USING (technician_id = auth.uid() OR expert_id = auth.uid() OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Technicians can create sessions" ON ar_troubleshooting_sessions
FOR INSERT WITH CHECK (technician_id = auth.uid());

CREATE POLICY "Session participants can update sessions" ON ar_troubleshooting_sessions
FOR UPDATE USING (technician_id = auth.uid() OR expert_id = auth.uid());

-- Mobile Capabilities
CREATE POLICY "Users can manage their mobile capabilities" ON mobile_capabilities
FOR ALL USING (user_id = auth.uid());

-- Integration Status
CREATE POLICY "Users can view integration status for their properties" ON integration_status
FOR SELECT USING (user_has_property_access(property_id) OR get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can manage integration status" ON integration_status
FOR ALL USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_iot_sensors_property ON iot_sensors(property_id);
CREATE INDEX IF NOT EXISTS idx_iot_sensors_type ON iot_sensors(sensor_type);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_sensor ON iot_sensor_readings(sensor_id);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_timestamp ON iot_sensor_readings(timestamp);
CREATE INDEX IF NOT EXISTS idx_smart_devices_property ON smart_home_devices(property_id);
CREATE INDEX IF NOT EXISTS idx_voice_commands_user ON voice_commands(user_id);
CREATE INDEX IF NOT EXISTS idx_ar_sessions_technician ON ar_troubleshooting_sessions(technician_id);
CREATE INDEX IF NOT EXISTS idx_mobile_capabilities_user ON mobile_capabilities(user_id);
CREATE INDEX IF NOT EXISTS idx_integration_status_property ON integration_status(property_id);

-- Update timestamp triggers
CREATE TRIGGER update_iot_sensors_updated_at
    BEFORE UPDATE ON iot_sensors
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_smart_devices_updated_at
    BEFORE UPDATE ON smart_home_devices
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_mobile_capabilities_updated_at
    BEFORE UPDATE ON mobile_capabilities
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER update_integration_status_updated_at
    BEFORE UPDATE ON integration_status
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();