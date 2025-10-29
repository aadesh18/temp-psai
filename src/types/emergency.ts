
export type EmergencyType = 'fire' | 'flood' | 'power' | 'weather' | 'security' | 'medical' | 'other';

export interface EmergencyPlan {
  id: string;
  propertyId: string;
  type: EmergencyType;
  steps: EmergencyStep[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyStep {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  responsibility?: string;
  estimatedTime?: string;
}
