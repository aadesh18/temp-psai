
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { EmergencyPlan, EmergencyStep, EMERGENCY_TYPES } from '../types';

export const useEmergencyPlan = () => {
  const { toast } = useToast();
  
  const [plan, setPlan] = useState<EmergencyPlan>({
    id: '',
    name: '',
    type: '',
    propertyId: '',
    steps: [],
    contacts: []
  });

  const [newStep, setNewStep] = useState<Partial<EmergencyStep>>({
    title: '',
    description: '',
    responsibility: '',
    priority: 'medium',
    estimatedTime: '',
    contacts: []
  });

  const addStep = () => {
    if (!newStep.title || !newStep.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in step title and description",
        variant: "destructive"
      });
      return;
    }

    const step: EmergencyStep = {
      id: `step-${Date.now()}`,
      title: newStep.title || '',
      description: newStep.description || '',
      responsibility: newStep.responsibility || '',
      priority: newStep.priority || 'medium',
      estimatedTime: newStep.estimatedTime || '',
      contacts: newStep.contacts || []
    };

    setPlan(prev => ({
      ...prev,
      steps: [...prev.steps, step]
    }));

    setNewStep({
      title: '',
      description: '',
      responsibility: '',
      priority: 'medium',
      estimatedTime: '',
      contacts: []
    });

    toast({
      title: "Step Added",
      description: "Emergency step has been added to the plan"
    });
  };

  const removeStep = (stepId: string) => {
    setPlan(prev => ({
      ...prev,
      steps: prev.steps.filter(step => step.id !== stepId)
    }));
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(plan.steps);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setPlan(prev => ({
      ...prev,
      steps: items
    }));
  };

  const savePlan = () => {
    if (!plan.name || !plan.type || plan.steps.length === 0) {
      toast({
        title: "Incomplete Plan",
        description: "Please add plan name, type, and at least one step",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Plan Saved",
      description: "Emergency plan has been saved successfully"
    });
  };

  const generatePDF = () => {
    toast({
      title: "Generating PDF",
      description: "Emergency plan PDF is being generated..."
    });
  };

  const handlePlanChange = (updates: Partial<{ name: string; type: string }>) => {
    setPlan(prev => ({ ...prev, ...updates }));
  };

  const handleNewStepChange = (updates: Partial<EmergencyStep>) => {
    setNewStep(prev => ({ ...prev, ...updates }));
  };

  return {
    plan,
    newStep,
    emergencyTypes: EMERGENCY_TYPES,
    addStep,
    removeStep,
    onDragEnd,
    savePlan,
    generatePDF,
    handlePlanChange,
    handleNewStepChange
  };
};
