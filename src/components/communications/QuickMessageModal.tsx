
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { User } from '@/types';
import { users } from '@/data/mock-data';
import MessageRecipientSelector from './quick-message/MessageRecipientSelector';
import MessagePrioritySelector from './quick-message/MessagePrioritySelector';
import MessageChannelSelector from './quick-message/MessageChannelSelector';
import MessageForm from './quick-message/MessageForm';

interface QuickMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
}

type Priority = 'low' | 'medium' | 'high' | 'urgent';
type Channel = 'email' | 'sms' | 'push' | 'portal';

const QuickMessageModal: React.FC<QuickMessageModalProps> = ({
  isOpen,
  onClose,
  currentUser
}) => {
  const { toast } = useToast();
  const [selectedRecipients, setSelectedRecipients] = useState<User[]>([]);
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [channels, setChannels] = useState<Channel[]>(['email', 'portal']);
  const [isLoading, setIsLoading] = useState(false);

  // Filter out current user from recipient options
  const availableUsers = users.filter(user => user.id !== currentUser?.id);

  const handleRecipientSelect = (userId: string) => {
    const user = availableUsers.find(u => u.id === userId);
    if (user && !selectedRecipients.find(r => r.id === userId)) {
      setSelectedRecipients([...selectedRecipients, user]);
    }
  };

  const removeRecipient = (userId: string) => {
    setSelectedRecipients(selectedRecipients.filter(r => r.id !== userId));
  };

  const handleChannelToggle = (channel: Channel, checked: boolean) => {
    if (checked) {
      setChannels([...channels, channel]);
    } else {
      setChannels(channels.filter(c => c !== channel));
    }
  };

  const handleSend = async () => {
    if (!subject.trim() || !content.trim() || selectedRecipients.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields and select at least one recipient.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast({
        title: "Message Sent Successfully",
        description: `Your message has been sent to ${selectedRecipients.length} recipient(s).`,
      });

      // Reset form
      setSelectedRecipients([]);
      setSubject('');
      setContent('');
      setPriority('medium');
      setChannels(['email', 'portal']);
      onClose();
    } catch (error) {
      toast({
        title: "Failed to Send Message",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Quick Message
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <MessageRecipientSelector
            selectedRecipients={selectedRecipients}
            availableUsers={availableUsers}
            onRecipientSelect={handleRecipientSelect}
            onRecipientRemove={removeRecipient}
          />

          <MessageForm
            subject={subject}
            content={content}
            onSubjectChange={setSubject}
            onContentChange={setContent}
          />

          <MessagePrioritySelector
            priority={priority}
            onPriorityChange={setPriority}
          />

          <MessageChannelSelector
            channels={channels}
            onChannelToggle={handleChannelToggle}
          />

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSend} disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuickMessageModal;
