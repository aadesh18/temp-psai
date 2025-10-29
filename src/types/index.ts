
// Re-export all types from individual files for backward compatibility
export * from './user';
export * from './property';
export * from './vendor';
export * from './maintenance';
export * from './emergency';
export * from './communication';
export * from './loss';
export * from './document';
export * from './alert';

export interface MaintenanceRequest {
  id: string;
  workOrderNumber?: string;
  propertyId: string;
  unitNumber?: string;
  title: string;
  description: string;
  type: 'preventive' | 'corrective' | 'emergency' | 'inspection';
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'submitted' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';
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
