-- Phase 5: Biometric Verification & Property Manager Control Center

-- Add QR code and biometric fields to sessions
ALTER TABLE virtual_name_tag_sessions
ADD COLUMN IF NOT EXISTS qr_code_data TEXT,
ADD COLUMN IF NOT EXISTS biometric_photo_url TEXT,
ADD COLUMN IF NOT EXISTS photo_verification_completed BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS photo_match_score NUMERIC,
ADD COLUMN IF NOT EXISTS manager_override_by UUID REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS manager_override_at TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS manager_override_reason TEXT;

-- Create table for property manager session overrides
CREATE TABLE IF NOT EXISTS security_session_overrides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES virtual_name_tag_sessions(id) ON DELETE CASCADE,
  manager_id UUID REFERENCES auth.users(id),
  override_type TEXT NOT NULL CHECK (override_type IN ('manual_approval', 'emergency_revoke', 'time_extension', 'force_verification')),
  reason TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create table for biometric verification records
CREATE TABLE IF NOT EXISTS biometric_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES virtual_name_tag_sessions(id) ON DELETE CASCADE,
  verification_method TEXT NOT NULL CHECK (verification_method IN ('photo_comparison', 'qr_scan', 'live_photo', 'fingerprint')),
  reference_photo_url TEXT,
  captured_photo_url TEXT,
  match_confidence NUMERIC,
  verification_result BOOLEAN NOT NULL,
  verification_metadata JSONB DEFAULT '{}'::jsonb,
  verified_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_session_overrides_manager ON security_session_overrides(manager_id);
CREATE INDEX idx_session_overrides_session ON security_session_overrides(session_id);
CREATE INDEX idx_biometric_verifications_session ON biometric_verifications(session_id);

-- Enable RLS
ALTER TABLE security_session_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE biometric_verifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for session overrides
CREATE POLICY "Property managers can manage overrides"
ON security_session_overrides FOR ALL
USING (
  get_current_user_role() IN ('admin', 'manager') OR
  manager_id = auth.uid()
);

-- RLS Policies for biometric verifications
CREATE POLICY "Users can view verifications for their sessions"
ON biometric_verifications FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM virtual_name_tag_sessions vnt
    WHERE vnt.id = biometric_verifications.session_id
    AND (vnt.technician_id = auth.uid() OR 
         vnt.tenant_profile_id IN (
           SELECT id FROM tenant_profiles WHERE user_id = auth.uid()
         ))
  ) OR get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "System can manage biometric verifications"
ON biometric_verifications FOR ALL
USING (true);

-- Enable real-time for new tables
ALTER TABLE security_session_overrides REPLICA IDENTITY FULL;
ALTER TABLE biometric_verifications REPLICA IDENTITY FULL;

DO $$ 
BEGIN 
  ALTER PUBLICATION supabase_realtime ADD TABLE security_session_overrides;
EXCEPTION 
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ 
BEGIN 
  ALTER PUBLICATION supabase_realtime ADD TABLE biometric_verifications;
EXCEPTION 
  WHEN duplicate_object THEN NULL;
END $$;