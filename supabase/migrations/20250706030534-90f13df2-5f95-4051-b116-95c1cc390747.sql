-- Enhance job_work_sessions table for AI-enabled checklist system
ALTER TABLE public.job_work_sessions 
ADD COLUMN IF NOT EXISTS ai_generated_checklist jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS checklist_completion_data jsonb DEFAULT '{}'::jsonb,
ADD COLUMN IF NOT EXISTS signature_timestamp timestamp with time zone,
ADD COLUMN IF NOT EXISTS dispatch_notification_sent boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS property_management_notified boolean DEFAULT false;

-- Add comment for documentation
COMMENT ON COLUMN public.job_work_sessions.ai_generated_checklist IS 'AI-generated checklist items specific to the job type and requirements';
COMMENT ON COLUMN public.job_work_sessions.checklist_completion_data IS 'Detailed completion tracking with timestamps and validation data';
COMMENT ON COLUMN public.job_work_sessions.signature_timestamp IS 'Timestamp when technician electronically signed the completed checklist';
COMMENT ON COLUMN public.job_work_sessions.dispatch_notification_sent IS 'Whether dispatch platform has been notified of completion';
COMMENT ON COLUMN public.job_work_sessions.property_management_notified IS 'Whether property management has been notified of completion';