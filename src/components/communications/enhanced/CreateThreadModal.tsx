import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { MessageSquare } from 'lucide-react';
import type { CreateThreadRequest } from '@/types/enhancedCommunication';
import ThreadTypeSelector from './forms/ThreadTypeSelector';
import ThreadFormFields from './forms/ThreadFormFields';
import ParticipantSelector from './forms/ParticipantSelector';

interface CreateThreadModalProps {
  open: boolean;
  onClose: () => void;
  onCreateThread: (request: CreateThreadRequest) => Promise<any>;
}

const CreateThreadModal: React.FC<CreateThreadModalProps> = ({
  open,
  onClose,
  onCreateThread
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    thread_type: 'general' as 'work_order' | 'emergency' | 'property' | 'general',
    subject: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    property_id: '',
    maintenance_request_id: '',
    emergency_plan_id: '',
    initial_message: ''
  });
  const [selectedParticipants, setSelectedParticipants] = useState<Array<{
    participant_id: string;
    participant_name: string;
    participant_role: string;
    participant_type: string;
  }>>([]);

  React.useEffect(() => {
    console.log('[CreateThreadModal] open prop changed:', open);
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject.trim() || !formData.initial_message.trim()) return;

    setLoading(true);
    try {
      await onCreateThread({
        thread_type: formData.thread_type,
        subject: formData.subject,
        priority: formData.priority,
        property_id: formData.property_id || undefined,
        maintenance_request_id: formData.maintenance_request_id || undefined,
        emergency_plan_id: formData.emergency_plan_id || undefined,
        initial_message: formData.initial_message,
        participants: selectedParticipants.map(p => ({
          participant_id: p.participant_id,
          participant_role: p.participant_role,
          participant_type: p.participant_type
        }))
      });
      
      setFormData({
        thread_type: 'general',
        subject: '',
        priority: 'medium',
        property_id: '',
        maintenance_request_id: '',
        emergency_plan_id: '',
        initial_message: ''
      });
      setSelectedParticipants([]);
      onClose();
    } catch (error) {
      console.error('Error creating thread:', error);
    } finally {
      setLoading(false);
    }
  };

  const addParticipant = (participant: any) => {
    if (!selectedParticipants.find(p => p.participant_id === participant.id)) {
      setSelectedParticipants([...selectedParticipants, {
        participant_id: participant.id,
        participant_name: participant.name,
        participant_role: participant.role,
        participant_type: participant.type
      }]);
    }
  };

  const removeParticipant = (participantId: string) => {
    setSelectedParticipants(selectedParticipants.filter(p => p.participant_id !== participantId));
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      console.log('[CreateThreadModal] Dialog onOpenChange called with:', isOpen);
      if (!isOpen) onClose();
    }}>
      <DialogContent className="z-[1000] bg-background border-border text-foreground max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <MessageSquare className="h-5 w-5" />
            Create New Thread
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <ThreadTypeSelector
            value={formData.thread_type}
            onChange={(value) => setFormData({ ...formData, thread_type: value })}
          />

          <ThreadFormFields
            formData={formData}
            onChange={(data) => setFormData({ ...formData, ...data })}
          />

          <ParticipantSelector
            selectedParticipants={selectedParticipants}
            onAdd={addParticipant}
            onRemove={removeParticipant}
          />

          <div className="flex items-center justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-white/20 text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !formData.subject.trim() || !formData.initial_message.trim()}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading ? 'Creating...' : 'Create Thread'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateThreadModal;
