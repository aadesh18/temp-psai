-- Phase 4: Security Verification Audit & Fraud Prevention

-- Create table for tracking verification attempts (fraud prevention)
CREATE TABLE IF NOT EXISTS security_verification_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES virtual_name_tag_sessions(id) ON DELETE CASCADE,
  attempt_type TEXT NOT NULL CHECK (attempt_type IN ('code_entry', 'qr_scan', 'biometric')),
  is_successful BOOLEAN NOT NULL DEFAULT false,
  verification_code_entered TEXT,
  device_fingerprint JSONB DEFAULT '{}'::jsonb,
  ip_address TEXT,
  location_data JSONB,
  failure_reason TEXT,
  suspicious_activity_flags JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create index for faster fraud detection queries
CREATE INDEX idx_verification_attempts_session ON security_verification_attempts(session_id);
CREATE INDEX idx_verification_attempts_failed ON security_verification_attempts(is_successful) WHERE is_successful = false;

-- Create table for comprehensive audit trail
CREATE TABLE IF NOT EXISTS security_session_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES virtual_name_tag_sessions(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id),
  event_type TEXT NOT NULL CHECK (event_type IN ('session_created', 'location_updated', 'geofence_entered', 'verification_attempted', 'verification_success', 'verification_failed', 'session_expired', 'session_ended', 'emergency_triggered')),
  event_data JSONB DEFAULT '{}'::jsonb,
  user_id UUID REFERENCES auth.users(id),
  user_role TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create indexes for audit queries
CREATE INDEX idx_audit_session ON security_session_audit_log(session_id);
CREATE INDEX idx_audit_property ON security_session_audit_log(property_id);
CREATE INDEX idx_audit_event_type ON security_session_audit_log(event_type);
CREATE INDEX idx_audit_created_at ON security_session_audit_log(created_at DESC);

-- Enable RLS
ALTER TABLE security_verification_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_session_audit_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies for verification attempts
CREATE POLICY "Tenants can view verification attempts for their sessions"
ON security_verification_attempts FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM virtual_name_tag_sessions vnt
    JOIN tenant_profiles tp ON tp.id = vnt.tenant_profile_id
    WHERE vnt.id = security_verification_attempts.session_id
    AND tp.user_id = auth.uid()
  )
);

CREATE POLICY "System can manage verification attempts"
ON security_verification_attempts FOR ALL
USING (true);

-- RLS Policies for audit log
CREATE POLICY "Property managers can view audit logs for their properties"
ON security_session_audit_log FOR SELECT
USING (
  user_has_property_access(property_id) OR 
  get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "System can insert audit logs"
ON security_session_audit_log FOR INSERT
WITH CHECK (true);

-- Enable real-time for new tables
ALTER TABLE security_verification_attempts REPLICA IDENTITY FULL;
ALTER TABLE security_session_audit_log REPLICA IDENTITY FULL;

DO $$ 
BEGIN 
  ALTER PUBLICATION supabase_realtime ADD TABLE security_verification_attempts;
EXCEPTION 
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ 
BEGIN 
  ALTER PUBLICATION supabase_realtime ADD TABLE security_session_audit_log;
EXCEPTION 
  WHEN duplicate_object THEN NULL;
END $$;