import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Zap, Users, X } from 'lucide-react';
import { EmergencyModalState } from '@/types/vendor-ecosystem-dashboard';

interface EmergencyResponsePanelProps {
  onDismiss: () => void;
  onOpenModal: (modalType: keyof EmergencyModalState) => void;
}

const EmergencyResponsePanel: React.FC<EmergencyResponsePanelProps> = ({ onDismiss, onOpenModal }) => {
  return (
    <Card className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border-red-500/50 relative animate-fade-in">
      <Button
        onClick={onDismiss}
        variant="ghost"
        size="sm"
        className="absolute top-4 right-4 text-white/60 hover:text-white hover:bg-white/10 z-10"
      >
        <X className="h-4 w-4" />
      </Button>
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-400 animate-pulse" />
          Emergency Response Center
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            onClick={() => onOpenModal('showEmergencyDispatch')}
            className="h-16 bg-red-600 hover:bg-red-700 text-white text-lg font-semibold"
          >
            <AlertTriangle className="h-6 w-6 mr-2" />
            Emergency Dispatch
          </Button>
          <Button 
            onClick={() => onOpenModal('showPriorityAssignment')}
            className="h-16 bg-orange-600 hover:bg-orange-700 text-white text-lg font-semibold"
          >
            <Zap className="h-6 w-6 mr-2" />
            Priority Assignment
          </Button>
          <Button 
            onClick={() => onOpenModal('showAllHandsProtocol')}
            className="h-16 bg-yellow-600 hover:bg-yellow-700 text-white text-lg font-semibold"
          >
            <Users className="h-6 w-6 mr-2" />
            All Hands Protocol
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmergencyResponsePanel;