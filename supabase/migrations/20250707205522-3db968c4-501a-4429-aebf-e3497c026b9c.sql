-- Phase 1D: Enhanced Field Operations Schema
-- Add enhanced job status tracking
ALTER TABLE maintenance_requests 
ADD COLUMN IF NOT EXISTS field_status text DEFAULT 'pending',
ADD COLUMN IF NOT EXISTS arrival_confirmed_at timestamp with time zone,
ADD COLUMN IF NOT EXISTS work_started_at timestamp with time zone,
ADD COLUMN IF NOT EXISTS materials_requested jsonb DEFAULT '[]',
ADD COLUMN IF NOT EXISTS signature_required boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS completion_signature text,
ADD COLUMN IF NOT EXISTS quality_score numeric DEFAULT 0;

-- Create field operation logs table
CREATE TABLE IF NOT EXISTS field_operation_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id uuid REFERENCES maintenance_requests(id) ON DELETE CASCADE,
  technician_id uuid NOT NULL,
  operation_type text NOT NULL, -- 'arrival', 'start_work', 'material_request', 'completion', 'signature'
  timestamp timestamp with time zone DEFAULT now(),
  location_data jsonb DEFAULT '{}', -- GPS coordinates, accuracy
  metadata jsonb DEFAULT '{}',
  created_at timestamp with time zone DEFAULT now()
);

-- Create enhanced materials tracking
CREATE TABLE IF NOT EXISTS materials_usage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id uuid REFERENCES maintenance_requests(id) ON DELETE CASCADE,
  technician_id uuid NOT NULL,
  material_name text NOT NULL,
  quantity_used numeric NOT NULL,
  unit_cost numeric,
  supplier text,
  tracking_code text,
  approved_by uuid,
  approved_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Create voice notes table
CREATE TABLE IF NOT EXISTS voice_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  maintenance_request_id uuid REFERENCES maintenance_requests(id) ON DELETE CASCADE,
  technician_id uuid NOT NULL,
  audio_url text NOT NULL,
  transcript text,
  transcription_confidence numeric,
  duration_seconds integer,
  note_type text DEFAULT 'general', -- 'general', 'safety', 'issue', 'completion'
  created_at timestamp with time zone DEFAULT now(),
  processed_at timestamp with time zone
);

-- Create AI photo analysis table
CREATE TABLE IF NOT EXISTS ai_photo_analysis (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id uuid REFERENCES job_photos(id) ON DELETE CASCADE,
  analysis_type text NOT NULL, -- 'damage_assessment', 'completion_verification', 'safety_check'
  confidence_score numeric NOT NULL,
  detected_objects jsonb DEFAULT '[]',
  safety_issues jsonb DEFAULT '[]',
  quality_indicators jsonb DEFAULT '{}',
  recommendations text[],
  analysis_timestamp timestamp with time zone DEFAULT now(),
  model_version text DEFAULT 'v1.0'
);

-- RLS policies for field operations
ALTER TABLE field_operation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE materials_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_photo_analysis ENABLE ROW LEVEL SECURITY;

-- Technicians can manage their field operations
CREATE POLICY "Technicians can manage their field operations" ON field_operation_logs
FOR ALL USING (technician_id = auth.uid());

CREATE POLICY "Technicians can manage their materials usage" ON materials_usage
FOR ALL USING (technician_id = auth.uid());

CREATE POLICY "Technicians can manage their voice notes" ON voice_notes
FOR ALL USING (technician_id = auth.uid());

-- Admins and managers can view all
CREATE POLICY "Admins can view all field operations" ON field_operation_logs
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can view all materials usage" ON materials_usage
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Admins can view all voice notes" ON voice_notes
FOR SELECT USING (get_current_user_role() = ANY (ARRAY['admin'::user_role, 'manager'::user_role]));

-- AI analysis accessible to all authenticated users
CREATE POLICY "Authenticated users can view AI analysis" ON ai_photo_analysis
FOR SELECT USING (auth.uid() IS NOT NULL);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_field_operation_logs_request_tech ON field_operation_logs(maintenance_request_id, technician_id);
CREATE INDEX IF NOT EXISTS idx_materials_usage_request ON materials_usage(maintenance_request_id);
CREATE INDEX IF NOT EXISTS idx_voice_notes_request ON voice_notes(maintenance_request_id);
CREATE INDEX IF NOT EXISTS idx_ai_photo_analysis_photo ON ai_photo_analysis(photo_id);

-- Update timestamp trigger for materials
CREATE TRIGGER update_materials_usage_updated_at
    BEFORE UPDATE ON materials_usage
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();