
export type MaintenanceType = 'preventive' | 'corrective' | 'emergency' | 'inspection';
export type MaintenanceStatus = 'pending' | 'submitted' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';
export type MaintenancePriority = 'low' | 'medium' | 'high' | 'urgent';

export interface MaintenanceRequest {
  id: string;
  propertyId: string;
  unitNumber?: string;
  title: string;
  description: string;
  type: MaintenanceType;
  category: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  requestedBy: string;
  assignedTo?: string;
  assignedVendor?: string;
  scheduledDate?: string;
  completedDate?: string;
  estimatedCost?: number;
  actualCost?: number;
  photos: string[];
  notes: MaintenanceNote[];
  recurring?: RecurringSchedule;
  createdAt: string;
  updatedAt: string;
}

export interface RecurringSchedule {
  frequency: 'weekly' | 'monthly' | 'quarterly' | 'annually';
  interval: number;
  nextDue: string;
  lastCompleted?: string;
}

export interface MaintenanceNote {
  id: string;
  userId: string;
  content: string;
  isInternal: boolean;
  createdAt: string;
}
