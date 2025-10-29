
export interface IncidentType {
  value: string;
  label: string;
  icon: string;
}

export interface SeverityLevel {
  value: string;
  label: string;
  color: string;
}

export interface AutomatedAction {
  action: string;
  status: 'pending' | 'completed' | 'in-progress';
  time: string;
  icon: any;
}

export interface GeneratedClaim {
  claimNumber: string;
  timestamp: string;
  estimatedValue: string;
  priority: string;
  documentsGenerated: number;
  vendorsNotified: number;
  adjustersContacted: number;
}
