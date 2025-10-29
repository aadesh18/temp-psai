import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { Camera as CapacitorCamera, CameraResultType, CameraSource } from '@capacitor/camera';
import { 
  Send, 
  Camera, 
  Paperclip, 
  Phone, 
  Video,
  User,
  MessageCircle,
  Clock
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  content: string;
  sender_id: string;
  sender_name: string;
  sender_role: string;
  created_at: string;
  message_type: 'text' | 'image' | 'voice' | 'system';
  is_read: boolean;
  is_tenant: boolean;
}

interface TenantCommunicationInterfaceProps {
  maintenanceRequestId: string;
  tenantProfileId: string;
  technicianId?: string;
  technicianName?: string;
  technicianPhotoUrl?: string;
  vendorCompanyName?: string;
}

const TenantCommunicationInterface: React.FC<TenantCommunicationInterfaceProps> = ({
  maintenanceRequestId,
  tenantProfileId,
  technicianId,
  technicianName,
  technicianPhotoUrl,
  vendorCompanyName
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadMessages();
    subscribeToMessages();
  }, [maintenanceRequestId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    try {
      // For now, create mock messages since the table structure is still being set up
      const mockMessages: Message[] = [
        {
          id: '1',
          content: 'Hello! I\'m your assigned technician. I\'ll be arriving shortly.',
          sender_id: technicianId || 'tech-1',
          sender_name: technicianName || 'Technician',
          sender_role: 'technician',
          created_at: new Date(Date.now() - 60000).toISOString(),
          message_type: 'text',
          is_read: true,
          is_tenant: false
        },
        {
          id: '2',
          content: 'Thank you! Looking forward to getting this fixed.',
          sender_id: 'tenant-1',
          sender_name: 'You',
          sender_role: 'tenant',
          created_at: new Date(Date.now() - 30000).toISOString(),
          message_type: 'text',
          is_read: true,
          is_tenant: true
        }
      ];

      setMessages(mockMessages);
    } catch (error) {
      console.error('Error loading messages:', error);
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const subscribeToMessages = () => {
    // Real-time subscription will be implemented when database is ready
    return () => {};
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    setSending(true);
    try {
      // Add message to local state immediately for better UX
      const newMsg: Message = {
        id: Date.now().toString(),
        content: newMessage.trim(),
        sender_id: 'tenant-1',
        sender_name: 'You',
        sender_role: 'tenant',
        created_at: new Date().toISOString(),
        message_type: 'text',
        is_read: true,
        is_tenant: true
      };

      setMessages(prev => [...prev, newMsg]);
      setNewMessage('');
      toast.success('Message sent');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSending(true);
      
      // Upload file to storage
      const fileName = `chat-${maintenanceRequestId}-${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from('job-photos')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('job-photos')
        .getPublicUrl(fileName);

      // Add message with attachment
      const newMsg: Message = {
        id: Date.now().toString(),
        content: `[File: ${file.name}]`,
        sender_id: 'tenant-1',
        sender_name: 'You',
        sender_role: 'tenant',
        created_at: new Date().toISOString(),
        message_type: file.type.startsWith('image/') ? 'image' : 'text',
        is_read: true,
        is_tenant: true
      };

      setMessages(prev => [...prev, newMsg]);
      toast.success('File uploaded successfully');
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('Failed to upload file');
    } finally {
      setSending(false);
    }
  };

  const handleCameraCapture = async () => {
    try {
      setSending(true);
      
      // Request camera permission and capture photo
      const image = await CapacitorCamera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (!image.dataUrl) {
        toast.error('Failed to capture photo');
        return;
      }

      // Convert dataUrl to blob
      const response = await fetch(image.dataUrl);
      const blob = await response.blob();

      // Upload to storage
      const fileName = `chat-photo-${maintenanceRequestId}-${Date.now()}.jpg`;
      const { error: uploadError } = await supabase.storage
        .from('job-photos')
        .upload(fileName, blob);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('job-photos')
        .getPublicUrl(fileName);

      // Add message with photo
      const newMsg: Message = {
        id: Date.now().toString(),
        content: `[Photo: ${fileName}]`,
        sender_id: 'tenant-1',
        sender_name: 'You',
        sender_role: 'tenant',
        created_at: new Date().toISOString(),
        message_type: 'image',
        is_read: true,
        is_tenant: true
      };

      setMessages(prev => [...prev, newMsg]);
      toast.success('Photo sent successfully');
    } catch (error) {
      console.error('Error capturing photo:', error);
      toast.error('Failed to capture photo');
    } finally {
      setSending(false);
    }
  };

  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString();
    }
  };

  const getSenderAvatar = (message: Message) => {
    if (!message.is_tenant && technicianPhotoUrl) {
      return technicianPhotoUrl;
    }
    return undefined;
  };

  const getSenderInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-[500px] flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={technicianPhotoUrl} alt={technicianName || 'Technician'} />
              <AvatarFallback>
                <User className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-base">
                {technicianName || 'Technician'}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {vendorCompanyName}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Phone className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="outline">
              <Video className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {/* Messages */}
      <CardContent className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                Start a conversation with your technician
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.is_tenant ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.is_tenant
                      ? 'bg-primary text-primary-foreground'
                      : message.sender_role === 'system'
                      ? 'bg-muted text-muted-foreground text-center'
                      : 'bg-muted'
                  }`}
                >
                  {!message.is_tenant && message.sender_role !== 'system' && (
                    <div className="flex items-center gap-2 mb-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={getSenderAvatar(message)} />
                        <AvatarFallback className="text-xs">
                          {getSenderInitials(message.sender_name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs font-medium">{message.sender_name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {message.sender_role}
                      </Badge>
                    </div>
                  )}
                  <p className="text-sm">{message.content}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Clock className="h-3 w-3 opacity-70" />
                    <span className="text-xs opacity-70">
                      {formatMessageTime(message.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="border-t pt-4 mt-4">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleFileUpload}
              disabled={sending}
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCameraCapture}
              disabled={sending}
            >
              <Camera className="h-4 w-4" />
            </Button>
            <Input
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={sending}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!newMessage.trim() || sending}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={handleFileSelected}
          accept="image/*,.pdf,.doc,.docx"
        />
      </CardContent>
    </Card>
  );
};

export default TenantCommunicationInterface;