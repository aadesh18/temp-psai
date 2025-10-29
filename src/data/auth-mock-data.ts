import { MockUser } from '@/types/auth-form';

export const mockUsers: MockUser[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    email: 'admin@propertyshield.ai',
    name: 'Admin User',
    role: 'admin',
    avatar: undefined,
    provider: 'email' as const,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    email: 'manager@propertyshield.ai',
    name: 'Property Manager',
    role: 'manager',
    avatar: undefined,
    provider: 'email' as const,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    email: 'vendor@propertyshieldai.com',
    name: 'Field Technician',
    role: 'vendor_tech',
    avatar: undefined,
    provider: 'email' as const,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    email: 'vendor@propertyshield.ai',
    name: 'Field Technician',
    role: 'vendor_tech',
    avatar: undefined,
    provider: 'email' as const,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    email: 'tenant@propertyshield.ai',
    name: 'Tenant User',
    role: 'tenant',
    avatar: undefined,
    provider: 'email' as const,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440006',
    email: 'maintenance@propertyshield.ai',
    name: 'Maintenance Technician',
    role: 'maintenance_tech',
    avatar: undefined,
    provider: 'email' as const,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  }
];