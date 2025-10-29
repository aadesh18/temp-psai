export interface TenantProfile {
  id: string;
  user_id: string;
  pm_company_id: string;
  property_id: string;
  unit_number: string;
  lease_start_date: string;
  lease_end_date: string;
  emergency_contacts: any;
  preferences: any;
  tenant_code: string;
  is_active: boolean;
  property?: {
    name: string;
    address: string;
  };
  pm_company?: {
    company_name: string;
    tenant_app_branding: any;
    feature_config: any;
  };
}

export interface AppBranding {
  appName: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl?: string;
}

export type TabType = 'home' | 'messages' | 'community' | 'ai-assistant' | 'directory' | 'settings' | 'requests' | 'communication' | 'tracking' | 'amenities' | 'profile';

export interface TenantAuthFormProps {
  propertyCode?: string;
  branding?: AppBranding;
}