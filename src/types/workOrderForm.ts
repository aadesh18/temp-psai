
import { z } from 'zod';

export const workOrderFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000, 'Description must be less than 1000 characters'),
  propertyId: z.string().min(1, 'Property selection is required'),
  unitNumber: z.string().optional(),
  type: z.enum(['preventive', 'corrective', 'emergency', 'inspection']),
  category: z.enum(['hvac', 'plumbing', 'electrical', 'cleaning', 'security', 'fire', 'other', 'restoration', 'landscaping', 'pest_control', 'general_maintenance', 'fire_watch', 'tree_service']),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  scheduledDate: z.string().optional(),
  estimatedCost: z.number().optional(),
  assignedTo: z.string().optional(),
  assignedVendor: z.string().optional(),
  photos: z.array(z.string()).default([])
});

export type WorkOrderFormData = z.infer<typeof workOrderFormSchema>;

export const MAINTENANCE_TYPES = [
  { value: 'preventive', label: 'Preventive Maintenance' },
  { value: 'corrective', label: 'Corrective Repair' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'inspection', label: 'Inspection' }
] as const;

export const MAINTENANCE_CATEGORIES = [
  { value: 'hvac', label: 'HVAC' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'electrical', label: 'Electrical' },
  { value: 'cleaning', label: 'Cleaning' },
  { value: 'security', label: 'Security' },
  { value: 'fire', label: 'Fire Safety' },
  { value: 'restoration', label: 'Restoration' },
  { value: 'landscaping', label: 'Landscaping' },
  { value: 'pest_control', label: 'Pest Control' },
  { value: 'general_maintenance', label: 'General Maintenance' },
  { value: 'fire_watch', label: 'Fire Watch' },
  { value: 'tree_service', label: 'Tree Service' },
  { value: 'other', label: 'Other' }
] as const;

export const MAINTENANCE_PRIORITIES = [
  { value: 'low', label: 'Low', color: 'text-green-600' },
  { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
  { value: 'high', label: 'High', color: 'text-orange-600' },
  { value: 'urgent', label: 'Urgent', color: 'text-red-600' }
] as const;
