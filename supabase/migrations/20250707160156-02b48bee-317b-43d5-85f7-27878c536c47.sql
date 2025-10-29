-- Enhanced Cross-Platform Communication System (Fixed)
-- Create enhanced message participants table
CREATE TABLE public.message_participants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID NOT NULL,
  participant_id UUID NOT NULL,
  participant_role USER_ROLE NOT NULL,
  participant_type TEXT NOT NULL DEFAULT 'user', -- 'user', 'manager', 'maintenance_coordinator', 'vendor_tech'
  read_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(message_id, participant_id)
);

-- Create enhanced message threads with work order context
CREATE TABLE public.enhanced_message_threads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  thread_type TEXT NOT NULL DEFAULT 'general', -- 'work_order', 'emergency', 'property', 'general'
  property_id UUID,
  maintenance_request_id UUID,
  emergency_plan_id UUID,
  subject TEXT NOT NULL,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'closed', 'archived')),
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Create enhanced messages table
CREATE TABLE public.enhanced_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  thread_id UUID NOT NULL REFERENCES enhanced_message_threads(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL,
  sender_role USER_ROLE NOT NULL,
  content TEXT NOT NULL,
  message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'voice', 'photo', 'document', 'system')),
  attachments JSONB DEFAULT '[]'::jsonb,
  voice_note_url TEXT,
  voice_note_transcript TEXT,
  ai_processed BOOLEAN DEFAULT false,
  ai_metadata JSONB DEFAULT '{}'::jsonb,
  reply_to_message_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create message read status table
CREATE TABLE public.message_read_status (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID NOT NULL REFERENCES enhanced_messages(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  read_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(message_id, user_id)
);

-- Create communication routing rules
CREATE TABLE public.communication_routing_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  rule_type TEXT NOT NULL, -- 'role_based', 'work_order', 'emergency', 'property'
  from_role USER_ROLE,
  to_role USER_ROLE,
  context_type TEXT, -- 'maintenance_request', 'emergency', 'property'
  auto_include_participants BOOLEAN DEFAULT true,
  notification_settings JSONB DEFAULT '{}'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on all new tables
ALTER TABLE public.message_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enhanced_message_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enhanced_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_read_status ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_routing_rules ENABLE ROW LEVEL SECURITY;

-- RLS Policies for message_participants
CREATE POLICY "Users can view their own participation"
ON public.message_participants
FOR SELECT
USING (participant_id = auth.uid() OR get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "System can manage participants"
ON public.message_participants
FOR ALL
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]) OR auth.uid() IS NOT NULL);

-- RLS Policies for enhanced_message_threads
CREATE POLICY "Users can view threads they participate in"
ON public.enhanced_message_threads
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM message_participants mp 
    JOIN enhanced_messages em ON mp.message_id = em.id 
    WHERE mp.participant_id = auth.uid() AND em.thread_id = enhanced_message_threads.id
  ) 
  OR created_by = auth.uid()
  OR get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Authenticated users can create threads"
ON public.enhanced_message_threads
FOR INSERT
WITH CHECK (created_by = auth.uid());

CREATE POLICY "Thread creators and participants can update"
ON public.enhanced_message_threads
FOR UPDATE
USING (created_by = auth.uid() OR get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

-- RLS Policies for enhanced_messages
CREATE POLICY "Users can view messages in their threads"
ON public.enhanced_messages
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM enhanced_message_threads emt
    WHERE emt.id = enhanced_messages.thread_id 
    AND (
      EXISTS (
        SELECT 1 FROM message_participants mp 
        JOIN enhanced_messages em ON mp.message_id = em.id 
        WHERE mp.participant_id = auth.uid() AND em.thread_id = emt.id
      ) 
      OR emt.created_by = auth.uid()
    )
  )
  OR get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Authenticated users can send messages"
ON public.enhanced_messages
FOR INSERT
WITH CHECK (sender_id = auth.uid());

CREATE POLICY "Message senders can update their messages"
ON public.enhanced_messages
FOR UPDATE
USING (sender_id = auth.uid());

-- RLS Policies for message_read_status
CREATE POLICY "Users can manage their own read status"
ON public.message_read_status
FOR ALL
USING (user_id = auth.uid());

-- RLS Policies for communication_routing_rules
CREATE POLICY "Admins can manage routing rules"
ON public.communication_routing_rules
FOR ALL
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Users can view routing rules"
ON public.communication_routing_rules
FOR SELECT
USING (true);

-- Insert default routing rules with correct enum values
INSERT INTO public.communication_routing_rules (rule_type, from_role, to_role, context_type, auto_include_participants, notification_settings) VALUES
('role_based', 'manager', 'maintenance_coordinator', 'maintenance_request', true, '{"email": true, "push": true, "sms": false}'::jsonb),
('role_based', 'maintenance_coordinator', 'maintenance_tech', 'maintenance_request', true, '{"email": true, "push": true, "sms": true}'::jsonb),
('role_based', 'manager', 'vendor_tech', 'maintenance_request', true, '{"email": true, "push": true, "sms": false}'::jsonb),
('role_based', 'vendor_tech', 'manager', 'maintenance_request', true, '{"email": true, "push": false, "sms": false}'::jsonb),
('role_based', 'maintenance_tech', 'maintenance_coordinator', 'maintenance_request', true, '{"email": true, "push": true, "sms": false}'::jsonb),
('role_based', 'vendor_admin', 'vendor_tech', 'maintenance_request', true, '{"email": true, "push": true, "sms": true}'::jsonb),
('role_based', 'vendorshield_company_admin', 'vendor_tech', 'maintenance_request', true, '{"email": true, "push": true, "sms": true}'::jsonb),
('emergency', 'maintenance_tech', 'maintenance_coordinator', 'emergency', true, '{"email": true, "push": true, "sms": true}'::jsonb),
('emergency', 'vendor_tech', 'manager', 'emergency', true, '{"email": true, "push": true, "sms": true}'::jsonb),
('emergency', 'vendor_tech', 'maintenance_coordinator', 'emergency', true, '{"email": true, "push": true, "sms": true}'::jsonb);

-- Create indexes for performance
CREATE INDEX idx_message_participants_participant ON message_participants(participant_id);
CREATE INDEX idx_message_participants_message ON message_participants(message_id);
CREATE INDEX idx_enhanced_message_threads_property ON enhanced_message_threads(property_id);
CREATE INDEX idx_enhanced_message_threads_maintenance ON enhanced_message_threads(maintenance_request_id);
CREATE INDEX idx_enhanced_messages_thread ON enhanced_messages(thread_id);
CREATE INDEX idx_enhanced_messages_sender ON enhanced_messages(sender_id);
CREATE INDEX idx_message_read_status_user ON message_read_status(user_id);

-- Enable realtime for new tables
ALTER TABLE public.enhanced_message_threads REPLICA IDENTITY FULL;
ALTER TABLE public.enhanced_messages REPLICA IDENTITY FULL;
ALTER TABLE public.message_read_status REPLICA IDENTITY FULL;

-- Add tables to realtime publication
ALTER publication supabase_realtime ADD TABLE public.enhanced_message_threads;
ALTER publication supabase_realtime ADD TABLE public.enhanced_messages;
ALTER publication supabase_realtime ADD TABLE public.message_read_status;