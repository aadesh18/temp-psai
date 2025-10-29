
export type AlertType = 'fire' | 'flood' | 'power' | 'weather' | 'security' | 'drill' | 'maintenance' | 'vendor' | 'insurance' | 'other';

export interface Alert {
  id: string;
  type: AlertType;
  propertyId: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  recipients: string[];
  resolvedAt?: string;
  resolvedBy?: string;
}
