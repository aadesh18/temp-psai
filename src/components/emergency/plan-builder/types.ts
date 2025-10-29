
export interface EmergencyStep {
  id: string;
  title: string;
  description: string;
  responsibility: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedTime: string;
  contacts: string[];
}

export interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  priority: number;
}

export interface EmergencyPlan {
  id: string;
  name: string;
  type: string;
  propertyId: string;
  steps: EmergencyStep[];
  contacts: EmergencyContact[];
}

export const EMERGENCY_TYPES = [
  'fire', 'flood', 'power-outage', 'security-breach', 
  'weather-emergency', 'medical-emergency', 'gas-leak', 'other'
] as const;

export type EmergencyType = typeof EMERGENCY_TYPES[number];
