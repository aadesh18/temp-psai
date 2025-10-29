import { 
  Shield, 
  Building, 
  FileText, 
  Users, 
  AlertTriangle, 
  Settings,
  MessageSquare,
  Wrench,
  BarChart3,
  ClipboardList,
  Award,
  Target,
  Home,
  Bell,
  Network,
  UserCheck,
  Truck,
  Smartphone
} from 'lucide-react';
import { UserRole } from '@/types';

export interface NavigationItem {
  title: string;
  icon: any;
  route: string;
  roles: UserRole[];
}

export interface NavigationGroup {
  title: string;
  icon: any;
  roles: UserRole[];
  items: NavigationItem[];
}

// Standalone items (no dropdown)
export const standaloneItems: NavigationItem[] = [
  {
    title: 'Dashboard',
    icon: Home,
    route: '/dashboard',
    roles: ['admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant', 'insurance_adjuster', 'lender']
  }
];

// Compliance as standalone item (positioned after Communication Hub)
export const lossControlItem: NavigationItem[] = [
  {
    title: 'Compliance',
    icon: Award,
    route: '/loss-control',
    roles: ['admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant', 'insurance_adjuster']
  }
];

// Grouped items with dropdowns
export const navigationGroups: NavigationGroup[] = [
  {
    title: 'Maintenance Ops',
    icon: Building,
    roles: ['admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant'],
    items: [
      {
        title: 'Properties',
        icon: Building,
        route: '/properties',
        roles: ['admin', 'manager', 'maintenance', 'insurance_adjuster', 'lender']
      },
      {
        title: 'Maintenance Hub',
        icon: Wrench,
        route: '/maintenance',
        roles: ['admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant']
      },
      {
        title: 'Maintenance Team',
        icon: UserCheck,
        route: '/maintenance/team-dispatch',
        roles: ['admin', 'manager', 'maintenance']
      },
      {
        title: 'Vendor Ecosystem',
        icon: Network,
        route: '/maintenance/vendors',
        roles: ['admin', 'manager', 'maintenance']
      },
      {
        title: 'VendorShield Pro',
        icon: Target,
        route: '/vendor-dispatch',
        roles: ['admin', 'manager', 'maintenance']
      },
      {
        title: 'Vendors Directory',
        icon: Users,
        route: '/vendors',
        roles: ['admin', 'manager', 'maintenance']
      },
      {
        title: 'Tenant Engagement',
        icon: Smartphone,
        route: '/tenant-engagement',
        roles: ['admin', 'manager']
      }
    ]
  },
  {
    title: 'Communication Hub',
    icon: MessageSquare,
    roles: ['admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant', 'insurance_adjuster', 'lender'],
    items: [
      {
        title: 'Communications',
        icon: MessageSquare,
        route: '/communications',
        roles: ['admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant', 'insurance_adjuster', 'lender']
      },
      {
        title: 'Alerts',
        icon: Bell,
        route: '/alerts',
        roles: ['admin', 'manager', 'vendor', 'maintenance', 'resident', 'tenant', 'insurance_adjuster', 'lender']
      },
      {
        title: 'Emergency Plans',
        icon: FileText,
        route: '/emergency-plans',
        roles: ['admin', 'manager', 'maintenance']
      }
    ]
  },
  {
    title: 'Risk & Insurance',
    icon: Shield,
    roles: ['admin', 'manager', 'insurance_adjuster', 'lender'],
    items: [
      {
        title: 'Insurance Optimization',
        icon: Target,
        route: '/insurance-optimization',
        roles: ['admin', 'manager', 'insurance_adjuster']
      },
      {
        title: 'Lender Risk Assessment',
        icon: Target,
        route: '/lender-risk-assessment',
        roles: ['admin', 'manager', 'lender']
      },
      {
        title: 'Risk Mapping',
        icon: Target,
        route: '/risk-mapping',
        roles: ['admin', 'manager', 'lender']
      }
    ]
  },
  {
    title: 'Reports & Analytics',
    icon: BarChart3,
    roles: ['admin', 'manager'],
    items: [
      {
        title: 'Reports',
        icon: BarChart3,
        route: '/reports',
        roles: ['admin', 'manager']
      },
      {
        title: 'Analytics Engine',
        icon: Target,
        route: '/analytics-engine',
        roles: ['admin', 'manager']
      },
      {
        title: 'Loss Management',
        icon: Shield,
        route: '/losses',
        roles: ['admin', 'manager', 'insurance_adjuster']
      },
      {
        title: 'Insurance Claims',
        icon: ClipboardList,
        route: '/insurance',
        roles: ['admin', 'manager', 'insurance_adjuster']
      }
    ]
  }
];

// Admin-only standalone items
export const adminItems: NavigationItem[] = [
  {
    title: 'Settings',
    icon: Settings,
    route: '/settings',
    roles: ['admin']
  }
];

// Legacy exports for backward compatibility
export const mainNavItems: NavigationItem[] = standaloneItems;
export const managementNavItems: NavigationItem[] = [];
export const adminNavItems: NavigationItem[] = adminItems;
