import React from 'react';
import { useToast } from '@/hooks/use-toast';
import { useEmergencyData } from '@/hooks/useEmergencyData';
import EmergencyHeader from './components/EmergencyHeader';
import EmergencyMetrics from './components/EmergencyMetrics';
import EmergencyAlert from './components/EmergencyAlert';
import EmergencyTabs from './components/EmergencyTabs';

const EmergencyResponseDashboard = () => {
  const { toast } = useToast();
  const { activeEmergencies, emergencyMetrics, updateEmergencyStep } = useEmergencyData();

  const handleEmergencyAction = (action: string, emergencyId: string) => {
    console.log(`AI executing ${action} for emergency ${emergencyId}`);
    toast({
      title: "AI Action Initiated",
      description: `${action} automatically executed by AI Emergency Orchestrator`,
    });

    // Simulate step progression
    if (action.includes('Next Step')) {
      updateEmergencyStep(emergencyId);
    }
  };

  const handleActivateEmergencyPlan = () => {
    toast({
      title: "Emergency Plan Activated",
      description: "AI Emergency Orchestrator has taken control and initiated response protocols",
    });
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <EmergencyHeader onActivateEmergencyPlan={handleActivateEmergencyPlan} />
      
      <EmergencyMetrics metrics={emergencyMetrics} />
      
      {activeEmergencies.length > 0 && (
        <div className="space-y-4">
          {activeEmergencies.map((emergency) => (
            <EmergencyAlert key={emergency.id} emergency={emergency} />
          ))}
        </div>
      )}
      
      <EmergencyTabs emergency={activeEmergencies[0]} onEmergencyAction={handleEmergencyAction} />
    </div>
  );
};

export default EmergencyResponseDashboard;