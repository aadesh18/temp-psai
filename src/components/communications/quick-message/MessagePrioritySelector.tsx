
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

type Priority = 'low' | 'medium' | 'high' | 'urgent';

interface MessagePrioritySelectorProps {
  priority: Priority;
  onPriorityChange: (priority: Priority) => void;
}

const MessagePrioritySelector: React.FC<MessagePrioritySelectorProps> = ({
  priority,
  onPriorityChange
}) => {
  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-blue-100 text-blue-800';
      case 'low': return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Priority</Label>
      <Select value={priority} onValueChange={onPriorityChange}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="urgent">Urgent</SelectItem>
        </SelectContent>
      </Select>
      <Badge className={getPriorityColor(priority)} variant="secondary">
        {priority.toUpperCase()}
      </Badge>
    </div>
  );
};

export default MessagePrioritySelector;
