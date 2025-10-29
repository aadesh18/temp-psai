
import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

type Channel = 'email' | 'sms' | 'push' | 'portal';

interface MessageChannelSelectorProps {
  channels: Channel[];
  onChannelToggle: (channel: Channel, checked: boolean) => void;
}

const MessageChannelSelector: React.FC<MessageChannelSelectorProps> = ({
  channels,
  onChannelToggle
}) => {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Send via</Label>
      <div className="grid grid-cols-2 gap-3">
        {(['email', 'sms', 'push', 'portal'] as Channel[]).map((channel) => (
          <div key={channel} className="flex items-center space-x-2">
            <Checkbox
              id={channel}
              checked={channels.includes(channel)}
              onCheckedChange={(checked) => onChannelToggle(channel, checked as boolean)}
            />
            <Label htmlFor={channel} className="capitalize text-sm">
              {channel === 'sms' ? 'SMS' : channel}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessageChannelSelector;
