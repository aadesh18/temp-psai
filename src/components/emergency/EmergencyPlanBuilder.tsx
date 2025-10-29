
import React from 'react';
import { useEmergencyPlan } from './plan-builder/hooks/useEmergencyPlan';
import PlanBuilderHeader from './plan-builder/PlanBuilderHeader';
import PlanConfiguration from './plan-builder/PlanConfiguration';
import AddEmergencyStep from './plan-builder/AddEmergencyStep';
import EmergencyContacts from './plan-builder/EmergencyContacts';
import EmergencyStepsList from './plan-builder/EmergencyStepsList';

const EmergencyPlanBuilder = () => {
  const {
    plan,
    newStep,
    emergencyTypes,
    addStep,
    removeStep,
    onDragEnd,
    savePlan,
    generatePDF,
    handlePlanChange,
    handleNewStepChange
  } = useEmergencyPlan();

  return (
    <div className="space-y-6">
      <PlanBuilderHeader onSavePlan={savePlan} onGeneratePDF={generatePDF} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <PlanConfiguration
          plan={plan}
          emergencyTypes={emergencyTypes}
          onPlanChange={handlePlanChange}
        />
        
        <AddEmergencyStep
          newStep={newStep}
          onNewStepChange={handleNewStepChange}
          onAddStep={addStep}
        />
        
        <EmergencyContacts />
      </div>

      <EmergencyStepsList
        steps={plan.steps}
        onDragEnd={onDragEnd}
        onRemoveStep={removeStep}
      />
    </div>
  );
};

export default EmergencyPlanBuilder;
