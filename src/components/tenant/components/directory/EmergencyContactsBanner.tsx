import React from 'react';
import { Button } from '@/components/ui/button';
import { Phone, AlertTriangle } from 'lucide-react';
import { DirectoryContact } from '@/data/directory-contacts';

interface EmergencyContactsBannerProps {
  emergencyContacts: DirectoryContact[];
  onCall: (phone: string) => void;
}

const EmergencyContactsBanner: React.FC<EmergencyContactsBannerProps> = ({ emergencyContacts, onCall }) => {
  return (
    <div className="space-y-3 mb-6">
      <div className="flex items-center gap-2 text-red-400">
        <AlertTriangle className="w-5 h-5" />
        <h3 className="font-semibold">EMERGENCY CONTACTS</h3>
      </div>
      {emergencyContacts.map((contact) => (
        <div
          key={contact.id}
          className="bg-red-900/20 border-2 border-red-500/50 rounded-xl p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-white">{contact.name}</h4>
              <p className="text-sm text-white/70">{contact.role}</p>
              {contact.description && (
                <p className="text-xs text-white/50 mt-1">{contact.description}</p>
              )}
            </div>
            <Button
              onClick={() => contact.phone && onCall(contact.phone)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmergencyContactsBanner;
