import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MessageSquare, Wrench, AlertTriangle, Building } from 'lucide-react';

interface ThreadTypeSelectorProps {
  value: 'work_order' | 'emergency' | 'property' | 'general';
  onChange: (value: 'work_order' | 'emergency' | 'property' | 'general') => void;
}

const ThreadTypeSelector: React.FC<ThreadTypeSelectorProps> = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="thread_type">Thread Type</Label>
      <Select value={value} onValueChange={onChange as any}>
        <SelectTrigger className="bg-white/10 border-white/20 text-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-gray-800 border-white/20">
          <SelectItem value="general" className="text-white">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              General Discussion
            </div>
          </SelectItem>
          <SelectItem value="work_order" className="text-white">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4" />
              Work Order Related
            </div>
          </SelectItem>
          <SelectItem value="emergency" className="text-white">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Emergency Response
            </div>
          </SelectItem>
          <SelectItem value="property" className="text-white">
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              Property Specific
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ThreadTypeSelector;
