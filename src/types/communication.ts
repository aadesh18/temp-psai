
export interface Message {
  id: string;
  senderId: string;
  recipientIds: string[];
  subject: string;
  content: string;
  attachments?: MessageAttachment[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isRead: Record<string, boolean>;
  createdAt: string;
  threadId?: string;
}

export interface MessageAttachment {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
}

export interface Communication {
  id: string;
  type: 'announcement' | 'maintenance_notice' | 'emergency_alert' | 'vendor_update' | 'insurance_update';
  propertyId: string;
  senderId: string;
  recipientIds: string[];
  title: string;
  content: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  channels: ('email' | 'sms' | 'push' | 'portal' | 'whatsapp' | 'voice' | 'video' | 'chat')[];
  scheduledFor?: string;
  sentAt?: string;
  readBy: Record<string, string>;
  responses: CommunicationResponse[];
  attachments: string[];
  createdAt: string;
  twilioConversationSid?: string;
  aiGenerated?: boolean;
  tasks?: CommunicationTask[];
}

export interface CommunicationResponse {
  id: string;
  userId: string;
  content: string;
  createdAt: string;
}

// Twilio Integration Types
export interface TwilioConversation {
  id: string;
  twilioConversationSid: string;
  propertyId?: string;
  participantPhone?: string;
  participantEmail?: string;
  participantWhatsapp?: string;
  participantName?: string;
  status: 'active' | 'inactive' | 'closed';
  metadata: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface CommunicationChannel {
  id: string;
  communicationId: string;
  channelType: 'sms' | 'whatsapp' | 'email' | 'voice' | 'video' | 'portal' | 'chat';
  twilioMessageSid?: string;
  twilioConversationSid?: string;
  deliveryStatus: 'pending' | 'sent' | 'delivered' | 'failed' | 'read';
  deliveryTimestamp?: string;
  channelMetadata: Record<string, any>;
  createdAt: string;
}

export interface CommunicationTask {
  id: string;
  communicationId: string;
  taskType: 'follow_up' | 'callback' | 'inspection' | 'repair' | 'appointment' | 'escalation';
  title: string;
  description?: string;
  assignedTo?: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  aiGenerated: boolean;
  aiConfidenceScore?: number;
  completionNotes?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AIAgentInteraction {
  id: string;
  communicationId?: string;
  agentType: 'triage' | 'translation' | 'sentiment' | 'compliance' | 'knowledge';
  interactionType: 'analysis' | 'response_generation' | 'routing' | 'escalation';
  inputData: Record<string, any>;
  outputData: Record<string, any>;
  confidenceScore?: number;
  processingTimeMs?: number;
  createdAt: string;
}

export interface CommunicationPreferences {
  id: string;
  userId: string;
  preferredChannels: string[];
  preferredLanguage: string;
  preferredTimeStart: string;
  preferredTimeEnd: string;
  timezone: string;
  emergencyContactMethod: string;
  autoTranslate: boolean;
  aiAssistanceEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

// Unified Communication Thread
export interface CommunicationThread {
  id: string;
  twilioConversationSid?: string;
  participants: ThreadParticipant[];
  messages: ThreadMessage[];
  tasks: CommunicationTask[];
  status: 'active' | 'closed' | 'archived';
  lastActivity: string;
  unreadCount: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  tags: string[];
  propertyId?: string;
}

export interface ThreadParticipant {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  role: 'tenant' | 'manager' | 'vendor' | 'admin';
  isOnline: boolean;
  lastSeen?: string;
  preferences: CommunicationPreferences;
}

export interface ThreadMessage {
  id: string;
  threadId: string;
  senderId: string;
  content: string;
  channelType: 'sms' | 'whatsapp' | 'email' | 'voice' | 'video' | 'portal' | 'chat';
  twilioMessageSid?: string;
  attachments: MessageAttachment[];
  isRead: boolean;
  deliveryStatus: 'pending' | 'sent' | 'delivered' | 'failed' | 'read';
  timestamp: string;
  aiProcessed: boolean;
  sentiment?: 'positive' | 'neutral' | 'negative' | 'urgent';
  translations?: Record<string, string>;
}
