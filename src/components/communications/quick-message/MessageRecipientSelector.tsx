
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { X, Users } from 'lucide-react';
import { User } from '@/types';

interface MessageRecipientSelectorProps {
  selectedRecipients: User[];
  availableUsers: User[];
  onRecipientSelect: (userId: string) => void;
  onRecipientRemove: (userId: string) => void;
}

const MessageRecipientSelector: React.FC<MessageRecipientSelectorProps> = ({
  selectedRecipients,
  availableUsers,
  onRecipientSelect,
  onRecipientRemove
}) => {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Recipients *</Label>
      <Select onValueChange={onRecipientSelect}>
        <SelectTrigger>
          <SelectValue placeholder="Select recipients..." />
        </SelectTrigger>
        <SelectContent>
          {availableUsers.map((user) => (
            <SelectItem key={user.id} value={user.id}>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{user.name}</span>
                <span className="text-xs text-gray-500 capitalize">({user.role})</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Selected Recipients */}
      {selectedRecipients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedRecipients.map((recipient) => (
            <Badge key={recipient.id} variant="secondary" className="flex items-center gap-1">
              {recipient.name}
              <button
                onClick={() => onRecipientRemove(recipient.id)}
                className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessageRecipientSelector;
