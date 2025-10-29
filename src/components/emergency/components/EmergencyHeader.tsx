import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Brain, Activity, Zap } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

interface EmergencyHeaderProps {
  onActivateEmergencyPlan: () => void;
}

const EmergencyHeader: React.FC<EmergencyHeaderProps> = ({ onActivateEmergencyPlan }) => {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-2 sm:gap-3">
          <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 flex-shrink-0" />
          <span className="truncate">Emergency AI Command Center</span>
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">
          Revolutionary AI-powered emergency response replacing outdated binders and PDFs
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
        <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-3 py-2 justify-center">
          <Activity className="h-4 w-4 mr-2" />
          AI Orchestrator Active
        </Badge>
        <Button 
          className="bg-red-600 hover:bg-red-700 w-full sm:w-auto"
          onClick={onActivateEmergencyPlan}
        >
          <Zap className="h-4 w-4 mr-2" />
          {isMobile ? 'Activate Plan' : 'Activate Emergency Plan'}
        </Button>
      </div>
    </div>
  );
};

export default EmergencyHeader;