
export type UserRole = 'admin' | 'manager' | 'vendor' | 'maintenance' | 'resident' | 'tenant' | 'insurance_adjuster' | 'lender' | 'vendor_admin' | 'vendor_tech' | 'vendor_manager' | 'maintenance_tech' | 'maintenance_supervisor' | 'maintenance_coordinator' | 'maintenance_director' | 'vendorshield_company_admin' | 'vendorshield_company_manager' | 'vendorshield_coordinator';

export type LanguageCode = 'en' | 'es' | 'zh' | 'fr' | 'de' | 'ar' | 'ko' | 'vi';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  assignedProperties: string[];
  unitNumber?: string; // for residents/tenants
  companyId?: string; // for vendors
  preferences: NotificationPreferences;
  preferredLanguage?: LanguageCode;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  emergencyOnly: boolean;
  maintenanceUpdates: boolean;
  vendorCommunications: boolean;
}
