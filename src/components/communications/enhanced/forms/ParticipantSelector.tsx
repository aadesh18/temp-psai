import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Plus, X } from 'lucide-react';

interface Participant {
  participant_id: string;
  participant_name: string;
  participant_role: string;
  participant_type: string;
}

interface ParticipantSelectorProps {
  selectedParticipants: Participant[];
  onAdd: (participant: any) => void;
  onRemove: (participantId: string) => void;
}

const availableParticipants = [
  { id: '1', name: 'John Smith', role: 'maintenance_coordinator', type: 'maintenance_coordinator' },
  { id: '2', name: 'Sarah Wilson', role: 'manager', type: 'property_manager' },
  { id: '3', name: 'Mike Johnson', role: 'vendor_tech', type: 'vendor_tech' },
  { id: '4', name: 'Lisa Chen', role: 'maintenance_tech', type: 'maintenance_tech' },
  { id: '5', name: 'David Brown', role: 'vendor_admin', type: 'vendor_admin' },
];

const ParticipantSelector: React.FC<ParticipantSelectorProps> = ({
  selectedParticipants,
  onAdd,
  onRemove
}) => {
  return (
    <div className="space-y-3">
      <Label>Participants</Label>
      
      {selectedParticipants.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedParticipants.map((participant) => (
            <Badge
              key={participant.participant_id}
              variant="secondary"
              className="bg-white/10 text-white border-white/20 flex items-center gap-1"
            >
              {participant.participant_name}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 text-white/60 hover:text-white"
                onClick={() => onRemove(participant.participant_id)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
      )}

      <div className="max-h-32 overflow-y-auto space-y-1">
        {availableParticipants
          .filter(p => !selectedParticipants.find(sp => sp.participant_id === p.id))
          .map((participant) => (
            <div
              key={participant.id}
              className="flex items-center justify-between p-2 bg-white/5 rounded hover:bg-white/10 cursor-pointer"
              onClick={() => onAdd(participant)}
            >
              <div>
                <p className="text-sm font-medium text-white">{participant.name}</p>
                <p className="text-xs text-white/60 capitalize">
                  {participant.role.replace('_', ' ')}
                </p>
              </div>
              <Plus className="h-4 w-4 text-white/60" />
            </div>
          ))}
      </div>
    </div>
  );
};

export default ParticipantSelector;
