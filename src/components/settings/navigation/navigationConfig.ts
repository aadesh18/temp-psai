import { 
  User, 
  Building, 
  Bell, 
  Shield, 
  Plug, 
  Palette, 
  Database, 
  CreditCard 
} from 'lucide-react';

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: React.ComponentType<any>;
  description: string;
  roles?: string[];
  badge?: string;
}

export const navigationItems: NavigationItem[] = [
  {
    id: 'account',
    label: 'Account & Profile',
    path: '/settings/account',
    icon: User,
    description: 'Personal information and preferences',
  },
  {
    id: 'organization',
    label: 'Organization',
    path: '/settings/organization',
    icon: Building,
    description: 'Company settings and team management',
    roles: ['admin', 'manager'],
    badge: 'Admin'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    path: '/settings/notifications',
    icon: Bell,
    description: 'Communication and alert preferences',
  },
  {
    id: 'security',
    label: 'Security',
    path: '/settings/security',
    icon: Shield,
    description: '2FA, sessions, and security settings',
  },
  {
    id: 'integrations',
    label: 'Integrations',
    path: '/settings/integrations',
    icon: Plug,
    description: 'API keys and third-party connections',
    roles: ['admin', 'manager'],
  },
  {
    id: 'appearance',
    label: 'Appearance',
    path: '/settings/appearance',
    icon: Palette,
    description: 'Theme and display preferences',
  },
  {
    id: 'data',
    label: 'Data & Privacy',
    path: '/settings/data',
    icon: Database,
    description: 'Export, retention, and privacy controls',
  },
  {
    id: 'billing',
    label: 'Billing & Usage',
    path: '/settings/billing',
    icon: CreditCard,
    description: 'Subscription and payment management',
    roles: ['admin'],
    badge: 'Admin Only'
  },
];