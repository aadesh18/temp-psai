import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ThreadFormData {
  thread_type: 'work_order' | 'emergency' | 'property' | 'general';
  subject: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  property_id: string;
  maintenance_request_id: string;
  emergency_plan_id: string;
  initial_message: string;
}

interface ThreadFormFieldsProps {
  formData: ThreadFormData;
  onChange: (data: Partial<ThreadFormData>) => void;
}

const ThreadFormFields: React.FC<ThreadFormFieldsProps> = ({ formData, onChange }) => {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="subject">Subject *</Label>
        <Input
          id="subject"
          value={formData.subject}
          onChange={(e) => onChange({ subject: e.target.value })}
          placeholder="Enter conversation subject"
          className="bg-white/10 border-white/20 text-white"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="priority">Priority</Label>
        <Select
          value={formData.priority}
          onValueChange={(value: any) => onChange({ priority: value })}
        >
          <SelectTrigger className="bg-white/10 border-white/20 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-white/20">
            <SelectItem value="low" className="text-white">Low Priority</SelectItem>
            <SelectItem value="medium" className="text-white">Medium Priority</SelectItem>
            <SelectItem value="high" className="text-white">High Priority</SelectItem>
            <SelectItem value="urgent" className="text-white">Urgent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {formData.thread_type === 'work_order' && (
        <div className="space-y-2">
          <Label htmlFor="maintenance_request_id">Work Order ID (Optional)</Label>
          <Input
            id="maintenance_request_id"
            value={formData.maintenance_request_id}
            onChange={(e) => onChange({ maintenance_request_id: e.target.value })}
            placeholder="Enter work order ID"
            className="bg-white/10 border-white/20 text-white"
          />
        </div>
      )}

      {formData.thread_type === 'property' && (
        <div className="space-y-2">
          <Label htmlFor="property_id">Property ID (Optional)</Label>
          <Input
            id="property_id"
            value={formData.property_id}
            onChange={(e) => onChange({ property_id: e.target.value })}
            placeholder="Enter property ID"
            className="bg-white/10 border-white/20 text-white"
          />
        </div>
      )}

      {formData.thread_type === 'emergency' && (
        <div className="space-y-2">
          <Label htmlFor="emergency_plan_id">Emergency Plan ID (Optional)</Label>
          <Input
            id="emergency_plan_id"
            value={formData.emergency_plan_id}
            onChange={(e) => onChange({ emergency_plan_id: e.target.value })}
            placeholder="Enter emergency plan ID"
            className="bg-white/10 border-white/20 text-white"
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="initial_message">Initial Message *</Label>
        <Textarea
          id="initial_message"
          value={formData.initial_message}
          onChange={(e) => onChange({ initial_message: e.target.value })}
          placeholder="Type your message..."
          className="bg-white/10 border-white/20 text-white min-h-[100px]"
          required
        />
      </div>
    </>
  );
};

export default ThreadFormFields;
