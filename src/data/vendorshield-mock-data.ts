// Comprehensive Mock Data for VendorShield Pro
// This file provides all mock data needed for investor presentations and demos

export const mockVendorShieldCompany = {
  id: 'demo-company-001',
  company_name: 'Elite Property Services Inc.',
  subscription_status: 'active',
  subscription_tier: 'professional',
  onboarding_completed: true,
  total_technicians: 12,
  active_jobs: 18,
  monthly_revenue: 47850,
  avg_rating: 4.8,
  total_properties_serviced: 45,
  jobs_completed_this_month: 156,
  response_time_avg: 18 // minutes
};

export const mockDashboardMetrics = {
  activeJobs: 18,
  monthlyRevenue: 47850,
  teamMembers: 12,
  avgRating: 4.8,
  completionRate: 94,
  customerSatisfaction: 96,
  revenueGrowth: 23.5,
  activeClients: 45
};

export const mockRecentActivity = [
  {
    id: 'act-1',
    icon: 'map-pin',
    title: 'Emergency HVAC repair dispatched',
    property: 'Oak Manor Apartments - Unit 4B',
    timeAgo: '12 minutes ago',
    type: 'dispatch'
  },
  {
    id: 'act-2',
    icon: 'check-circle',
    title: 'Plumbing maintenance completed',
    property: 'Sunset Ridge Condos - Unit 12A',
    timeAgo: '1 hour ago',
    type: 'completion'
  },
  {
    id: 'act-3',
    icon: 'users',
    title: 'New technician onboarded',
    property: 'Sarah Martinez joined team',
    timeAgo: '3 hours ago',
    type: 'team'
  },
  {
    id: 'act-4',
    icon: 'star',
    title: '5-star review received',
    property: 'Maple Street Properties',
    timeAgo: '5 hours ago',
    type: 'review'
  },
  {
    id: 'act-5',
    icon: 'dollar-sign',
    title: 'Payment received',
    property: '$2,450 from PropertyShield Partners',
    timeAgo: '6 hours ago',
    type: 'payment'
  }
];

export const mockActiveJobs = [
  {
    id: 'job-1',
    workOrderNumber: 'WO-HIIZPO8UZ',
    title: 'HVAC System Emergency Repair',
    property: 'Oak Manor Apartments',
    address: '123 Oak Street, Unit 4B',
    priority: 'urgent',
    status: 'in_progress',
    assignedTo: 'John Smith',
    estimatedCompletion: '2 hours',
    clientType: 'propertyshield',
    value: 850
  },
  {
    id: 'job-2',
    workOrderNumber: 'WO-ZJSYJ31NV',
    title: 'Plumbing Leak Investigation',
    property: 'Sunset Ridge Condos',
    address: '456 Pine Avenue, Unit 12A',
    priority: 'high',
    status: 'assigned',
    assignedTo: 'Maria Garcia',
    estimatedCompletion: '1.5 hours',
    clientType: 'propertyshield',
    value: 425
  },
  {
    id: 'job-3',
    workOrderNumber: 'WO-7DZC7SXRS',
    title: 'Electrical Panel Upgrade',
    property: 'Riverside Towers',
    address: '789 River Road, Suite 301',
    priority: 'medium',
    status: 'scheduled',
    assignedTo: 'David Wilson',
    scheduledFor: 'Tomorrow 10:00 AM',
    clientType: 'direct_client',
    value: 1250
  }
];

export const mockTechnicians = [
  {
    id: 'tech-1',
    name: 'John Smith',
    email: 'john.smith@elitepropertyservices.com',
    phone: '(555) 123-4567',
    avatar: 'JS',
    status: 'busy',
    skills: ['HVAC', 'Plumbing', 'Electrical'],
    rating: 4.9,
    jobsCompleted: 234,
    currentJob: {
      id: 'job-1',
      title: 'HVAC System Emergency Repair',
      eta: '45 minutes'
    },
    availability: 'On Job Site'
  },
  {
    id: 'tech-2',
    name: 'Maria Garcia',
    email: 'maria.garcia@elitepropertyservices.com',
    phone: '(555) 234-5678',
    avatar: 'MG',
    status: 'available',
    skills: ['Plumbing', 'General Maintenance', 'Appliance Repair'],
    rating: 4.8,
    jobsCompleted: 198,
    availability: 'Available'
  },
  {
    id: 'tech-3',
    name: 'David Wilson',
    email: 'david.wilson@elitepropertyservices.com',
    phone: '(555) 345-6789',
    avatar: 'DW',
    status: 'available',
    skills: ['Electrical', 'HVAC', 'Smart Home Systems'],
    rating: 4.7,
    jobsCompleted: 156,
    availability: 'Available'
  },
  {
    id: 'tech-4',
    name: 'Sarah Martinez',
    email: 'sarah.martinez@elitepropertyservices.com',
    phone: '(555) 456-7890',
    avatar: 'SM',
    status: 'busy',
    skills: ['Carpentry', 'Painting', 'General Maintenance'],
    rating: 4.9,
    jobsCompleted: 89,
    currentJob: {
      id: 'job-4',
      title: 'Kitchen Cabinet Repair',
      eta: '2 hours'
    },
    availability: 'On Job Site'
  }
];

export const mockPropertyShieldJobs = [
  {
    id: 'ps-1',
    propertyName: 'Oak Manor Apartments',
    address: '123 Oak Street',
    managementCompany: 'ABC Property Management',
    activeJobs: 3,
    completedJobs: 45,
    totalValue: 12450,
    nextScheduled: 'Tomorrow 9:00 AM'
  },
  {
    id: 'ps-2',
    propertyName: 'Sunset Ridge Condos',
    address: '456 Pine Avenue',
    managementCompany: 'Sunset Property Group',
    activeJobs: 2,
    completedJobs: 67,
    totalValue: 18900,
    nextScheduled: 'Wednesday 2:00 PM'
  },
  {
    id: 'ps-3',
    propertyName: 'Riverside Towers',
    address: '789 River Road',
    managementCompany: 'Premier Property Partners',
    activeJobs: 1,
    completedJobs: 34,
    totalValue: 9800,
    nextScheduled: 'Friday 11:00 AM'
  }
];

export const mockDirectClients = [
  {
    id: 'dc-1',
    name: 'Johnson Residence',
    address: '321 Maple Street',
    contactPerson: 'Robert Johnson',
    phone: '(555) 111-2222',
    activeJobs: 1,
    lifetimeValue: 5600,
    memberSince: '2023-08-15'
  },
  {
    id: 'dc-2',
    name: 'Miller Family Home',
    address: '654 Elm Drive',
    contactPerson: 'Jennifer Miller',
    phone: '(555) 333-4444',
    activeJobs: 0,
    lifetimeValue: 3200,
    memberSince: '2024-01-20'
  }
];

export const mockPerformanceMetrics = {
  week: {
    jobsCompleted: 42,
    revenue: 11250,
    avgRating: 4.8,
    responseTime: 16
  },
  month: {
    jobsCompleted: 156,
    revenue: 47850,
    avgRating: 4.8,
    responseTime: 18
  },
  quarter: {
    jobsCompleted: 487,
    revenue: 142300,
    avgRating: 4.7,
    responseTime: 19
  }
};

export const mockAIInsights = [
  {
    id: 'ai-1',
    type: 'opportunity',
    title: 'Preventive Maintenance Opportunity',
    description: 'Oak Manor Apartments HVAC systems due for seasonal maintenance. Estimated revenue: $3,400',
    confidence: 92,
    potentialRevenue: 3400
  },
  {
    id: 'ai-2',
    type: 'efficiency',
    title: 'Route Optimization Available',
    description: 'Rescheduling 3 jobs could reduce travel time by 45 minutes today',
    confidence: 88,
    timeSavings: 45
  },
  {
    id: 'ai-3',
    type: 'risk',
    title: 'Resource Allocation Alert',
    description: 'Peak demand expected Thursday 2-5 PM. Consider adding temporary coverage',
    confidence: 85,
    impact: 'medium'
  }
];

export const mockRevenueData = [
  { month: 'Jan', revenue: 38500, jobs: 142 },
  { month: 'Feb', revenue: 41200, jobs: 156 },
  { month: 'Mar', revenue: 39800, jobs: 149 },
  { month: 'Apr', revenue: 43600, jobs: 167 },
  { month: 'May', revenue: 45900, jobs: 178 },
  { month: 'Jun', revenue: 47850, jobs: 184 }
];

export const mockCommunicationThreads = [
  {
    id: 'thread-1',
    subject: 'HVAC Emergency - Oak Manor Unit 4B',
    participants: ['Property Manager', 'John Smith', 'Tenant'],
    lastMessage: 'Technician en route, ETA 15 minutes',
    unreadCount: 2,
    priority: 'urgent',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  },
  {
    id: 'thread-2',
    subject: 'Scheduled Maintenance Confirmation',
    participants: ['Property Manager', 'Maria Garcia'],
    lastMessage: 'Confirmed for tomorrow at 10 AM',
    unreadCount: 0,
    priority: 'medium',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  }
];
