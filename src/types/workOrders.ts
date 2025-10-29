
export interface WorkOrderFilters {
  statuses: string[];
  dateFrom: Date | null;
  dateTo: Date | null;
  propertyId: string;
  unitNumber: string;
  minCost: string;
  maxCost: string;
}
