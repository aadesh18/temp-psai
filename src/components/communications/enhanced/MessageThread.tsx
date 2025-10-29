import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  ArrowLeft, 
  Send, 
  Paperclip, 
  Mic, 
  Image,
  Phone,
  Video,
  MoreVertical,
  Reply,
  Copy,
  Forward
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useEnhancedCommunications } from '@/hooks/useEnhancedCommunications';
import type { EnhancedMessageThread, EnhancedMessage, SendMessageRequest } from '@/types/enhancedCommunication';

interface MessageThreadProps {
  thread: EnhancedMessageThread;
  onBack: () => void;
  onSendMessage: (request: SendMessageRequest) => Promise<any>;
  onMarkAsRead: (messageIds: string[]) => Promise<void>;
}

const MessageThread: React.FC<MessageThreadProps> = ({
  thread,
  onBack,
  onSendMessage,
  onMarkAsRead
}) => {
  const { user } = useAuth();
  const { getThreadMessages } = useEnhancedCommunications();
  const [messages, setMessages] = useState<EnhancedMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [replyTo, setReplyTo] = useState<EnhancedMessage | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load messages for this thread
  useEffect(() => {
    const loadMessages = async () => {
      setLoading(true);
      try {
        const threadMessages = await getThreadMessages(thread.id);
        setMessages(threadMessages);
        
        // Mark unread messages as read
        const unreadMessageIds = threadMessages
          .filter(msg => !msg.is_read && msg.sender_id !== user?.id)
          .map(msg => msg.id);
        
        if (unreadMessageIds.length > 0) {
          await onMarkAsRead(unreadMessageIds);
        }
      } catch (error) {
        console.error('Error loading messages:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, [thread.id, getThreadMessages, onMarkAsRead, user?.id]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    try {
      setLoading(true);
      await onSendMessage({
        thread_id: thread.id,
        content: newMessage,
        reply_to_message_id: replyTo?.id
      });
      
      setNewMessage('');
      setReplyTo(null);
      
      // Refresh messages
      const updatedMessages = await getThreadMessages(thread.id);
      setMessages(updatedMessages);
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const getMessageTypeIcon = (type: string) => {
    switch (type) {
      case 'voice': return '🎵';
      case 'photo': return '📷';
      case 'document': return '📄';
      case 'system': return '🤖';
      default: return null;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20 mb-4">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <CardTitle className="text-white flex items-center gap-2">
                  {thread.subject}
                  <div className={`w-2 h-2 rounded-full ${getPriorityColor(thread.priority)}`} />
                </CardTitle>
                <p className="text-white/60 text-sm">
                  {thread.thread_type.replace('_', ' ')} • {messages.length} messages
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge 
                variant="outline" 
                className={`border-white/20 ${
                  thread.status === 'active' ? 'text-green-400 border-green-400' :
                  thread.status === 'closed' ? 'text-gray-400 border-gray-400' :
                  'text-yellow-400 border-yellow-400'
                }`}
              >
                {thread.status}
              </Badge>
              
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Phone className="h-4 w-4" />
              </Button>
              
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Video className="h-4 w-4" />
              </Button>
              
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Messages */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20 flex-1 flex flex-col">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading && messages.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <span className="text-white/60">Loading messages...</span>
            </div>
          ) : (
            messages.map((message) => {
              const isOwnMessage = message.sender_id === user?.id;
              const messageIcon = getMessageTypeIcon(message.message_type);
              
              return (
                <div 
                  key={message.id} 
                  className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[70%] ${isOwnMessage ? 'flex-row-reverse' : ''}`}>
                    {/* Avatar */}
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarFallback className="bg-white/10 text-white text-xs">
                        {message.sender_name?.split(' ').map(n => n[0]).join('') || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    
                    {/* Message Bubble */}
                    <div className={`space-y-1 ${isOwnMessage ? 'items-end' : 'items-start'} flex flex-col`}>
                      {/* Sender & Time */}
                      <div className={`flex items-center gap-2 text-xs text-white/60 ${
                        isOwnMessage ? 'flex-row-reverse' : ''
                      }`}>
                        <span className="font-medium">{message.sender_name}</span>
                        <span>{formatTimestamp(message.created_at)}</span>
                      </div>
                      
                      {/* Reply Context */}
                      {message.reply_to_message_id && (
                        <div className="bg-white/5 border-l-2 border-white/20 pl-3 py-1 text-xs text-white/60">
                          Replying to previous message
                        </div>
                      )}
                      
                      {/* Message Content */}
                      <div className={`p-3 rounded-lg ${
                        isOwnMessage 
                          ? 'bg-red-600 text-white' 
                          : 'bg-white/20 text-white'
                      }`}>
                        {messageIcon && (
                          <div className="text-lg mb-1">{messageIcon}</div>
                        )}
                        
                        <p className="whitespace-pre-wrap">{message.content}</p>
                        
                        {/* Attachments */}
                        {message.attachments && message.attachments.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {message.attachments.map((attachment: any, index: number) => (
                              <div key={index} className="flex items-center gap-2 text-xs bg-white/10 p-2 rounded">
                                <Paperclip className="h-3 w-3" />
                                <span>{attachment.fileName}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Voice Note */}
                        {message.voice_note_url && (
                          <div className="mt-2 flex items-center gap-2 text-xs">
                            <Mic className="h-3 w-3" />
                            <span>Voice message</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Message Actions */}
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-white/60 hover:text-white"
                          onClick={() => setReplyTo(message)}
                        >
                          <Reply className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-white/60 hover:text-white"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </CardContent>
        
        {/* Message Input */}
        <div className="p-4 border-t border-white/20">
          {/* Reply Preview */}
          {replyTo && (
            <div className="mb-3 p-2 bg-white/5 border-l-2 border-red-500 rounded text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white/60">Replying to {replyTo.sender_name}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-white/60"
                  onClick={() => setReplyTo(null)}
                >
                  ×
                </Button>
              </div>
              <p className="text-white/80 truncate">{replyTo.content}</p>
            </div>
          )}
          
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <Image className="h-4 w-4" />
            </Button>
            
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <Mic className="h-4 w-4" />
            </Button>
            
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-white/10 border-white/20 text-white placeholder-white/60"
              disabled={loading}
            />
            
            <Button
              type="submit"
              disabled={!newMessage.trim() || loading}
              className="bg-red-600 hover:bg-red-700"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default MessageThread;