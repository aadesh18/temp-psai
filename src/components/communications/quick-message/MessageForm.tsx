
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface MessageFormProps {
  subject: string;
  content: string;
  onSubjectChange: (subject: string) => void;
  onContentChange: (content: string) => void;
}

const MessageForm: React.FC<MessageFormProps> = ({
  subject,
  content,
  onSubjectChange,
  onContentChange
}) => {
  return (
    <>
      {/* Subject */}
      <div className="space-y-2">
        <Label htmlFor="subject" className="text-sm font-medium">Subject *</Label>
        <Input
          id="subject"
          value={subject}
          onChange={(e) => onSubjectChange(e.target.value)}
          placeholder="Enter message subject..."
          className="w-full"
        />
      </div>

      {/* Message Content */}
      <div className="space-y-2">
        <Label htmlFor="content" className="text-sm font-medium">Message *</Label>
        <Textarea
          id="content"
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="Type your message here..."
          className="min-h-[120px] resize-none"
        />
        <div className="text-xs text-gray-500 text-right">
          {content.length} characters
        </div>
      </div>
    </>
  );
};

export default MessageForm;
