
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import EmergencyHeader from './EmergencyHeader';
import EmergencyStepCard from './EmergencyStepCard';
import ImpactSummary from './ImpactSummary';
import EmergencyEmptyState from './EmergencyEmptyState';
import { EmergencyStep, ActiveEmergencyPlanProps } from './types';
import { initialEmergencySteps } from './emergencyStepsData';

const ActiveEmergencyPlan: React.FC<ActiveEmergencyPlanProps> = ({ emergency }) => {
  const { toast } = useToast();
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [steps, setSteps] = useState<EmergencyStep[]>(initialEmergencySteps);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleStepAction = (stepId: string, action: string) => {
    setSteps(prev => prev.map(step => {
      if (step.id === stepId) {
        const newStatus = action === 'complete' ? 'completed' : 
                         action === 'start' ? 'in-progress' : step.status;
        
        return { 
          ...step, 
          status: newStatus,
          actualTime: newStatus === 'completed' ? step.estimatedTime : step.actualTime
        };
      }
      return step;
    }));

    toast({
      title: "AI Action Executed",
      description: `Emergency step ${action}d by AI Emergency Orchestrator`,
    });
  };

  if (!emergency) {
    return <EmergencyEmptyState />;
  }

  return (
    <div className="space-y-6">
      <EmergencyHeader 
        emergency={emergency}
        timeElapsed={timeElapsed}
        steps={steps}
      />

      <div className="space-y-4">
        {steps.map((step, index) => (
          <EmergencyStepCard
            key={step.id}
            step={step}
            index={index}
            onStepAction={handleStepAction}
          />
        ))}
      </div>

      <ImpactSummary />
    </div>
  );
};

export default ActiveEmergencyPlan;
