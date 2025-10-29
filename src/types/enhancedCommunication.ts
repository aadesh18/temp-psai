export interface EnhancedMessageThread {
  id: string;
  thread_type: 'work_order' | 'emergency' | 'property' | 'general';
  property_id?: string;
  maintenance_request_id?: string;
  emergency_plan_id?: string;
  subject: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'active' | 'closed' | 'archived';
  last_message_at: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  metadata: Record<string, any>;
  participants?: MessageParticipant[];
  messages?: EnhancedMessage[];
  unread_count?: number;
}

export interface EnhancedMessage {
  id: string;
  thread_id: string;
  sender_id: string;
  sender_role: string;
  content: string;
  message_type: 'text' | 'voice' | 'photo' | 'document' | 'system';
  attachments: Array<{
    id: string;
    fileName: string;
    fileUrl: string;
    fileType: string;
    fileSize: number;
  }>;
  voice_note_url?: string;
  voice_note_transcript?: string;
  ai_processed: boolean;
  ai_metadata: Record<string, any>;
  reply_to_message_id?: string;
  created_at: string;
  updated_at: string;
  is_read?: boolean;
  sender_name?: string;
}

export interface MessageParticipant {
  id: string;
  message_id: string;
  participant_id: string;
  participant_role: string;
  participant_type: string;
  read_at?: string;
  is_active: boolean;
  created_at: string;
  participant_name?: string;
}

export interface CommunicationRoutingRule {
  id: string;
  rule_type: string;
  from_role?: string;
  to_role?: string;
  context_type?: string;
  auto_include_participants: boolean;
  notification_settings: Record<string, boolean>;
  is_active: boolean;
  created_at: string;
}

export interface CreateThreadRequest {
  thread_type: 'work_order' | 'emergency' | 'property' | 'general';
  subject: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  property_id?: string;
  maintenance_request_id?: string;
  emergency_plan_id?: string;
  initial_message: string;
  participants: Array<{
    participant_id: string;
    participant_role: string;
    participant_type: string;
  }>;
}

export interface SendMessageRequest {
  thread_id: string;
  content: string;
  message_type?: 'text' | 'voice' | 'photo' | 'document';
  attachments?: Array<{
    fileName: string;
    fileUrl: string;
    fileType: string;
    fileSize: number;
  }>;
  voice_note_url?: string;
  reply_to_message_id?: string;
}