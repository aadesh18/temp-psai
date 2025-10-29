import { Wrench, Settings } from 'lucide-react';
import { UserRole } from '@/types/user';
import { AppConfig } from '@/types/route-based-login';

export const getAppConfig = (targetRole: UserRole): AppConfig => {
  if (targetRole === 'maintenance_tech') {
    return {
      icon: Wrench,
      bgClass: 'bg-gradient-to-br from-blue-50 to-indigo-100',
      iconBg: 'bg-blue-600',
      titleColor: 'text-blue-900',
      buttonClass: 'bg-blue-600 hover:bg-blue-700',
      cardBg: 'bg-blue-50',
      demoEmail: 'maintenance@propertyshield.ai'
    };
  } else {
    return {
      icon: Settings,
      bgClass: 'bg-gradient-to-br from-red-50 to-orange-100',
      iconBg: 'bg-red-600',
      titleColor: 'text-red-900',
      buttonClass: 'bg-red-600 hover:bg-red-700',
      cardBg: 'bg-red-50',
      demoEmail: 'vendor@propertyshield.ai'
    };
  }
};