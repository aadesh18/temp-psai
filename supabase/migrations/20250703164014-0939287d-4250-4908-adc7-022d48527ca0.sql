-- Create Twilio integration tables for omnichannel communication hub

-- Twilio conversations table for unified conversation tracking
CREATE TABLE public.twilio_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  twilio_conversation_sid TEXT UNIQUE NOT NULL,
  property_id UUID REFERENCES public.properties(id),
  participant_phone TEXT,
  participant_email TEXT,
  participant_whatsapp TEXT,
  participant_name TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'closed')),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Communication channels table for multi-channel tracking
CREATE TABLE public.communication_channels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  communication_id UUID REFERENCES public.communications(id) ON DELETE CASCADE,
  channel_type TEXT NOT NULL CHECK (channel_type IN ('sms', 'whatsapp', 'email', 'voice', 'video', 'portal', 'chat')),
  twilio_message_sid TEXT,
  twilio_conversation_sid TEXT REFERENCES public.twilio_conversations(twilio_conversation_sid),
  delivery_status TEXT DEFAULT 'pending' CHECK (delivery_status IN ('pending', 'sent', 'delivered', 'failed', 'read')),
  delivery_timestamp TIMESTAMP WITH TIME ZONE,
  channel_metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Communication tasks table for AI-powered task management
CREATE TABLE public.communication_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  communication_id UUID REFERENCES public.communications(id) ON DELETE CASCADE,
  task_type TEXT NOT NULL CHECK (task_type IN ('follow_up', 'callback', 'inspection', 'repair', 'appointment', 'escalation')),
  title TEXT NOT NULL,
  description TEXT,
  assigned_to UUID REFERENCES public.profiles(id),
  due_date TIMESTAMP WITH TIME ZONE,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  ai_generated BOOLEAN DEFAULT false,
  ai_confidence_score NUMERIC(3,2),
  completion_notes TEXT,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI agent interactions table for tracking AI assistance
CREATE TABLE public.ai_agent_interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  communication_id UUID REFERENCES public.communications(id),
  agent_type TEXT NOT NULL CHECK (agent_type IN ('triage', 'translation', 'sentiment', 'compliance', 'knowledge')),
  interaction_type TEXT NOT NULL CHECK (interaction_type IN ('analysis', 'response_generation', 'routing', 'escalation')),
  input_data JSONB,
  output_data JSONB,
  confidence_score NUMERIC(3,2),
  processing_time_ms INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Communication preferences table for stakeholder preferences
CREATE TABLE public.communication_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  preferred_channels TEXT[] DEFAULT ARRAY['email', 'portal'],
  preferred_language TEXT DEFAULT 'en',
  preferred_time_start TIME DEFAULT '09:00:00',
  preferred_time_end TIME DEFAULT '17:00:00',
  timezone TEXT DEFAULT 'UTC',
  emergency_contact_method TEXT DEFAULT 'phone',
  auto_translate BOOLEAN DEFAULT false,
  ai_assistance_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Indexes for performance
CREATE INDEX idx_twilio_conversations_property_id ON public.twilio_conversations(property_id);
CREATE INDEX idx_twilio_conversations_participant_phone ON public.twilio_conversations(participant_phone);
CREATE INDEX idx_communication_channels_communication_id ON public.communication_channels(communication_id);
CREATE INDEX idx_communication_channels_twilio_sid ON public.communication_channels(twilio_conversation_sid);
CREATE INDEX idx_communication_tasks_assigned_to ON public.communication_tasks(assigned_to);
CREATE INDEX idx_communication_tasks_due_date ON public.communication_tasks(due_date);
CREATE INDEX idx_communication_tasks_status ON public.communication_tasks(status);
CREATE INDEX idx_ai_agent_interactions_communication_id ON public.ai_agent_interactions(communication_id);

-- Enable RLS
ALTER TABLE public.twilio_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_agent_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_preferences ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view conversations for their properties" ON public.twilio_conversations
  FOR SELECT USING (property_id IS NULL OR user_has_property_access(property_id));

CREATE POLICY "Admins can manage all conversations" ON public.twilio_conversations
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Users can view communication channels" ON public.communication_channels
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage communication channels" ON public.communication_channels
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Users can view their assigned tasks" ON public.communication_tasks
  FOR SELECT USING (assigned_to = auth.uid() OR get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Users can update their assigned tasks" ON public.communication_tasks
  FOR UPDATE USING (assigned_to = auth.uid());

CREATE POLICY "Admins can manage all tasks" ON public.communication_tasks
  FOR ALL USING (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Users can view AI interactions" ON public.ai_agent_interactions
  FOR SELECT USING (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Users can manage their own preferences" ON public.communication_preferences
  FOR ALL USING (user_id = auth.uid());

-- Triggers for updated_at
CREATE TRIGGER update_twilio_conversations_updated_at
  BEFORE UPDATE ON public.twilio_conversations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_communication_tasks_updated_at
  BEFORE UPDATE ON public.communication_tasks
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_communication_preferences_updated_at
  BEFORE UPDATE ON public.communication_preferences
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();