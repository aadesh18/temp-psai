// Re-export all data and helper functions
export { users } from './users';
export { properties } from './properties';
export { alerts } from './alerts';
export { maintenanceRequests } from './maintenance-requests';
export { communications } from './communications';
export { vendors } from './vendors';
export { documents } from './documents';
export { emergencyPlans } from './emergency-plans';

// Helper functions
import { properties } from './properties';
import { alerts } from './alerts';
import { vendors } from './vendors';
import { documents } from './documents';
import { emergencyPlans } from './emergency-plans';

export const getPropertyById = (id: string) => {
  return properties.find(property => property.id === id);
};

export const getActiveAlerts = () => {
  return alerts.filter(alert => alert.isActive);
};

export const getVendorsByPropertyId = (propertyId: string) => {
  return vendors.filter(vendor => vendor.propertyIds.includes(propertyId));
};

export const getDocumentsByPropertyId = (propertyId: string) => {
  return documents.filter(document => document.propertyId === propertyId);
};

export const getEmergencyPlansByPropertyId = (propertyId: string) => {
  return emergencyPlans.filter(plan => plan.propertyId === propertyId);
};

export const getAlertsByPropertyId = (propertyId: string) => {
  return alerts.filter(alert => alert.propertyId === propertyId);
};

export const getEmergencyPlanById = (id: string) => {
  return emergencyPlans.find(plan => plan.id === id);
};