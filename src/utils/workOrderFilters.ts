
import { MaintenanceRequest } from '@/types';
import { WorkOrderFilters } from '@/types/workOrders';

export const applyWorkOrderFilters = (
  orders: MaintenanceRequest[],
  searchTerm: string,
  selectedPriority: string,
  filters: WorkOrderFilters
): MaintenanceRequest[] => {
  let filtered = orders;

  // Search filter
  if (searchTerm) {
    filtered = filtered.filter(order => 
      order.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Priority filter
  if (selectedPriority !== 'all') {
    filtered = filtered.filter(order => order.priority === selectedPriority);
  }

  // Status filter
  if (filters.statuses.length > 0) {
    filtered = filtered.filter(order => filters.statuses.includes(order.status));
  }

  // Property ID filter
  if (filters.propertyId) {
    filtered = filtered.filter(order => 
      order.propertyId.includes(filters.propertyId)
    );
  }

  // Unit number filter
  if (filters.unitNumber) {
    filtered = filtered.filter(order => 
      order.unitNumber && order.unitNumber.includes(filters.unitNumber)
    );
  }

  // Date range filter
  if (filters.dateFrom) {
    filtered = filtered.filter(order => 
      new Date(order.createdAt) >= filters.dateFrom!
    );
  }

  if (filters.dateTo) {
    filtered = filtered.filter(order => 
      new Date(order.createdAt) <= filters.dateTo!
    );
  }

  // Cost range filter
  if (filters.minCost) {
    const minCost = parseFloat(filters.minCost);
    filtered = filtered.filter(order => 
      (order.estimatedCost || 0) >= minCost
    );
  }

  if (filters.maxCost) {
    const maxCost = parseFloat(filters.maxCost);
    filtered = filtered.filter(order => 
      (order.estimatedCost || 0) <= maxCost
    );
  }

  return filtered;
};
