
import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';

interface EmptyEmergencyPlansStateProps {
  onCreateFirstPlan: () => void;
}

const EmptyEmergencyPlansState: React.FC<EmptyEmergencyPlansStateProps> = ({
  onCreateFirstPlan
}) => {
  return (
    <div className="p-12 text-center">
      <FileText className="h-12 w-12 mx-auto mb-4 text-white/40" />
      <p className="text-white/60 mb-4">No emergency plans found</p>
      <Button 
        variant="outline" 
        className="border-white/20 text-white hover:bg-white/10"
        onClick={onCreateFirstPlan}
      >
        Create First Plan
      </Button>
    </div>
  );
};

export default EmptyEmergencyPlansState;
