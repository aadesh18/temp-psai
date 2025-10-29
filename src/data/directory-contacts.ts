export interface DirectoryContact {
  id: string;
  name: string;
  role: string;
  category: 'emergency' | 'property' | 'amenity' | 'service' | 'vendor';
  phone?: string;
  email?: string;
  hours?: string;
  address?: string;
  coordinates?: { lat: number; lng: number };
  avatar?: string;
  isEmergency?: boolean;
  isOnline?: boolean;
  description?: string;
  website?: string;
  status?: string;
}

export const directoryContacts: DirectoryContact[] = [
  // Emergency Contacts
  {
    id: 'emergency-911',
    name: 'Emergency Services',
    role: 'Police / Fire / Medical',
    category: 'emergency',
    phone: '911',
    isEmergency: true,
    description: 'For life-threatening emergencies only',
  },
  {
    id: 'emergency-security',
    name: 'Beverly Towers Security',
    role: '24/7 Emergency Line',
    category: 'emergency',
    phone: '+1-555-7328',
    isEmergency: true,
    isOnline: true,
    description: 'On-site security team available 24/7',
  },
  {
    id: 'emergency-maintenance',
    name: 'After-Hours Maintenance',
    role: 'Emergency Repairs',
    category: 'emergency',
    phone: '+1-555-8743',
    isEmergency: true,
    description: 'For urgent maintenance issues outside business hours',
  },

  // Property Team
  {
    id: 'property-lisa',
    name: 'Lisa Anderson',
    role: 'Property Manager',
    category: 'property',
    phone: '+1-555-0199',
    email: 'lisa@beverlytowers.com',
    hours: 'Mon-Fri 9am-5pm',
    isOnline: true,
    avatar: 'LA',
  },
  {
    id: 'property-james',
    name: 'James Parker',
    role: 'Assistant Manager',
    category: 'property',
    phone: '+1-555-0198',
    email: 'james@beverlytowers.com',
    hours: 'Mon-Fri 9am-5pm',
    isOnline: false,
    avatar: 'JP',
  },
  {
    id: 'property-reception',
    name: 'Reception Desk',
    role: 'Front Desk',
    category: 'property',
    phone: '+1-555-0100',
    email: 'reception@beverlytowers.com',
    hours: 'Mon-Sun 8am-6pm',
    isOnline: true,
  },

  // Maintenance Team
  {
    id: 'tech-001',
    name: 'Mike Johnson',
    role: 'Lead Technician - ABC Plumbing',
    category: 'vendor',
    phone: '+1-555-0123',
    email: 'mike@abcplumbing.com',
    isOnline: true,
    status: 'En route to Unit 12A - ETA 12 min',
    avatar: 'MJ',
  },
  {
    id: 'maintenance-david',
    name: 'David Chen',
    role: 'HVAC Specialist',
    category: 'vendor',
    phone: '+1-555-0124',
    email: 'david@coolair.com',
    isOnline: false,
    avatar: 'DC',
  },
  {
    id: 'maintenance-maria',
    name: 'Maria Lopez',
    role: 'General Maintenance',
    category: 'vendor',
    phone: '+1-555-0125',
    hours: 'Mon-Fri 8am-4pm',
    isOnline: true,
    avatar: 'ML',
  },

  // Amenities
  {
    id: 'amenity-fitness',
    name: 'Fitness Center',
    role: 'Gym & Workout Facilities',
    category: 'amenity',
    phone: '+1-555-0100',
    hours: '6am-10pm Daily',
    description: 'State-of-the-art equipment, personal training available',
  },
  {
    id: 'amenity-pool',
    name: 'Pool & Spa',
    role: 'Recreation',
    category: 'amenity',
    phone: '+1-555-0100',
    hours: '8am-8pm (May-September)',
    description: 'Heated pool, hot tub, poolside lounge',
  },
  {
    id: 'amenity-community',
    name: 'Community Room',
    role: 'Event Space',
    category: 'amenity',
    phone: '+1-555-0100',
    hours: '24/7 with key card',
    description: 'Private events, resident gatherings, reservations required',
  },
  {
    id: 'amenity-business',
    name: 'Business Center',
    role: 'Workspace',
    category: 'amenity',
    phone: '+1-555-0100',
    hours: 'Mon-Fri 8am-8pm',
    description: 'Computers, printers, conference room',
  },

  // Local Services
  {
    id: 'service-market',
    name: 'Sunset Market',
    role: 'Grocery Store',
    category: 'service',
    phone: '+1-555-1001',
    address: '1250 Sunset Blvd (0.2 mi)',
    hours: '7am-11pm Daily',
    coordinates: { lat: 34.0525, lng: -118.2440 },
    website: 'sunsetmarket.com',
  },
  {
    id: 'service-pharmacy',
    name: 'Beverly Pharmacy',
    role: 'Pharmacy & Convenience',
    category: 'service',
    phone: '+1-555-1002',
    address: '1255 Sunset Blvd (0.3 mi)',
    hours: '24/7',
    coordinates: { lat: 34.0523, lng: -118.2442 },
  },
  {
    id: 'service-dryclean',
    name: 'Clean Express',
    role: 'Dry Cleaning & Laundry',
    category: 'service',
    phone: '+1-555-1003',
    address: '1240 Sunset Blvd (0.1 mi)',
    hours: 'Mon-Sat 7am-7pm',
    coordinates: { lat: 34.0520, lng: -118.2435 },
  },
  {
    id: 'service-coffee',
    name: 'The Daily Grind',
    role: 'Coffee Shop',
    category: 'service',
    phone: '+1-555-1004',
    address: '1245 Sunset Blvd (0.2 mi)',
    hours: 'Mon-Fri 6am-6pm, Sat-Sun 7am-5pm',
    coordinates: { lat: 34.0524, lng: -118.2438 },
  },
  {
    id: 'service-pizza',
    name: 'Sunset Pizza',
    role: 'Italian Restaurant',
    category: 'service',
    phone: '+1-555-1005',
    address: '1260 Sunset Blvd (0.4 mi)',
    hours: 'Sun-Thu 11am-10pm, Fri-Sat 11am-11pm',
    coordinates: { lat: 34.0526, lng: -118.2445 },
    description: 'Delivery available',
  },

  // Vendors
  {
    id: 'vendor-plumbing',
    name: 'ABC Plumbing Services',
    role: 'Plumbing Contractor',
    category: 'vendor',
    phone: '+1-555-0123',
    email: 'contact@abcplumbing.com',
    hours: '24/7 Emergency Service',
  },
  {
    id: 'vendor-hvac',
    name: 'Cool Air HVAC',
    role: 'Heating & Cooling',
    category: 'vendor',
    phone: '+1-555-0124',
    email: 'service@coolair.com',
    hours: 'Mon-Sat 8am-6pm, Emergency on-call',
  },
  {
    id: 'vendor-electric',
    name: 'Bright Electric',
    role: 'Electrical Services',
    category: 'vendor',
    phone: '+1-555-0126',
    email: 'help@brightelectric.com',
    hours: '24/7 Emergency Service',
  },
  {
    id: 'vendor-landscape',
    name: 'Green Spaces Landscaping',
    role: 'Grounds Maintenance',
    category: 'vendor',
    phone: '+1-555-0127',
    email: 'info@greenspaces.com',
    hours: 'Mon-Fri 7am-3pm',
  },
];

export const getCategoryLabel = (category: DirectoryContact['category']) => {
  switch (category) {
    case 'emergency':
      return '🚨 Emergency';
    case 'property':
      return '🏢 Property Team';
    case 'amenity':
      return '🏋️ Amenities';
    case 'service':
      return '🏪 Local Services';
    case 'vendor':
      return '🔧 Vendors';
    default:
      return category;
  }
};
