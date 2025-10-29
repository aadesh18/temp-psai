import { UserRole } from '@/types/user';

export interface RouteBasedLoginProps {
  targetRole: UserRole;
  appName: string;
}

export interface RouteBasedUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  assignedProperties: any[];
  preferences: {
    email: boolean;
    sms: boolean;
    push: boolean;
    emergencyOnly: boolean;
    maintenanceUpdates: boolean;
    vendorCommunications: boolean;
  };
  isActive: boolean;
  createdAt: string;
  lastLogin: string;
}

export interface AppConfig {
  icon: React.ComponentType<any>;
  bgClass: string;
  iconBg: string;
  titleColor: string;
  buttonClass: string;
  cardBg: string;
  demoEmail: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}