export type TabType = 'dashboard' | 'jobs' | 'messages' | 'directory' | 'settings' | 'schedule';

export type ViewMode = 
  | 'dashboard'
  | 'urgent-job-detail' 
  | 'regular-job-detail'
  | 'navigation'
  | 'arrival-confirmed'
  | 'job-checklist'
  | 'job-notes'
  | 'job-work'
  | 'completed-job-review';

export interface WorkOrder {
  id: string;
  workOrderNumber: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed';
  propertyName: string;
  propertyAddress: string;
  unitNumber?: string;
  tenantPhone?: string;
  scheduledDate: string;
  estimatedHours: number;
  coordinates?: { lat: number; lng: number };
}