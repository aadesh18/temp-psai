
import React from 'react';
import { TabComponentProps } from './types';
import { Button } from '@/components/ui/button';
import { getEmergencyPlansByPropertyId } from '@/data/mock-data';
import { useEmergencyPlanActions } from './emergency/hooks/useEmergencyPlanActions';
import EmergencyPlanCard from './emergency/EmergencyPlanCard';
import EmptyEmergencyPlansState from './emergency/EmptyEmergencyPlansState';

const EmergencyPlansTab: React.FC<TabComponentProps> = ({ property }) => {
  const emergencyPlans = getEmergencyPlansByPropertyId(property.id);
  const {
    handleCreatePlan,
    handleCreateFirstPlan,
    handleViewPlan,
    handleDownloadPDF
  } = useEmergencyPlanActions(property);

  return (
    <div className="bg-white/5 rounded-xl border border-white/10">
      <div className="p-6 flex justify-between items-center border-b border-white/10">
        <h3 className="font-semibold text-white text-lg">Emergency Plans</h3>
        <Button 
          size="sm" 
          className="bg-blue-600 hover:bg-blue-700"
          onClick={handleCreatePlan}
        >
          New Plan
        </Button>
      </div>
      
      {emergencyPlans.length === 0 ? (
        <EmptyEmergencyPlansState onCreateFirstPlan={handleCreateFirstPlan} />
      ) : (
        <div className="divide-y divide-white/10">
          {emergencyPlans.map(plan => (
            <EmergencyPlanCard
              key={plan.id}
              plan={plan}
              onView={handleViewPlan}
              onDownloadPDF={handleDownloadPDF}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default EmergencyPlansTab;
