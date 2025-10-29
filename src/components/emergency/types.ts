
export interface EmergencyStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'blocked';
  assignedTo: string;
  estimatedTime: string;
  actualTime?: string;
  dependencies: string[];
  aiSuggestions: string[];
  criticalPath: boolean;
  automationLevel: 'manual' | 'assisted' | 'automated';
  insuranceRelevant: boolean;
  documentation: string[];
}

export interface ActiveEmergencyPlanProps {
  emergency: any;
}
