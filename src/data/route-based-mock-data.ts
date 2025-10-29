import { UserRole } from '@/types/user';
import { RouteBasedUser } from '@/types/route-based-login';

export const getRouteBasedMockUsers = (targetRole: UserRole): RouteBasedUser[] => {
  if (targetRole === 'maintenance_tech') {
    return [{
      id: '550e8400-e29b-41d4-a716-446655440006',
      email: 'maintenance@propertyshield.ai',
      name: 'Maintenance Technician',
      role: 'maintenance_tech' as UserRole,
      assignedProperties: [],
      preferences: {
        email: true,
        sms: true,
        push: true,
        emergencyOnly: false,
        maintenanceUpdates: true,
        vendorCommunications: true
      },
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }];
  } else {
    return [{
      id: '550e8400-e29b-41d4-a716-446655440003',
      email: 'vendor@propertyshield.ai',
      name: 'Field Technician',
      role: 'vendor_tech' as UserRole,
      assignedProperties: [],
      preferences: {
        email: true,
        sms: true,
        push: true,
        emergencyOnly: false,
        maintenanceUpdates: true,
        vendorCommunications: true
      },
      isActive: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }];
  }
};