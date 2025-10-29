import { APIEndpoint, ExternalSystem, APIStats } from '@/types/api-integration';

export const mockAPIEndpoints: APIEndpoint[] = [
  {
    id: '1',
    name: 'Property Data Sync',
    type: 'rest',
    url: 'https://api.example.com/properties',
    method: 'GET',
    status: 'active',
    authentication: 'api_key',
    description: 'Synchronize property information from external PMS',
    requestsToday: 1247,
    successRate: 98.5,
    avgResponseTime: 245,
    lastUsed: '2 minutes ago',
    rateLimit: 1000,
    rateLimitRemaining: 756
  },
  {
    id: '2',
    name: 'Maintenance Webhook',
    type: 'webhook',
    url: 'https://api.example.com/webhooks/maintenance',
    method: 'POST',
    status: 'active',
    authentication: 'bearer',
    description: 'Receive maintenance updates from external systems',
    requestsToday: 89,
    successRate: 96.7,
    avgResponseTime: 156,
    lastUsed: '15 minutes ago',
    rateLimit: 500,
    rateLimitRemaining: 411
  },
  {
    id: '3',
    name: 'Vendor Performance API',
    type: 'rest',
    url: 'https://api.example.com/vendors/performance',
    method: 'POST',
    status: 'testing',
    authentication: 'oauth',
    description: 'Push vendor performance data to external analytics',
    requestsToday: 45,
    successRate: 89.3,
    avgResponseTime: 890,
    lastUsed: '1 hour ago',
    rateLimit: 200,
    rateLimitRemaining: 155
  },
  {
    id: '4',
    name: 'Insurance Claims Feed',
    type: 'streaming',
    url: 'wss://api.example.com/claims/stream',
    method: 'GET',
    status: 'error',
    authentication: 'api_key',
    description: 'Real-time insurance claims data stream',
    requestsToday: 0,
    successRate: 0,
    avgResponseTime: 0,
    lastUsed: '2 hours ago',
    rateLimit: 100,
    rateLimitRemaining: 100
  }
];

export const mockExternalSystems: ExternalSystem[] = [
  {
    id: '1',
    name: 'Yardi Voyager',
    type: 'property_management',
    logo: 'YV',
    status: 'connected',
    description: 'Property management system integration',
    endpoints: ['properties', 'tenants', 'leases', 'maintenance'],
    dataFlow: 'bidirectional',
    lastSync: '5 minutes ago',
    syncStatus: 'success'
  },
  {
    id: '2',
    name: 'Salesforce CRM',
    type: 'crm',
    logo: 'SF',
    status: 'connected',
    description: 'Customer relationship management',
    endpoints: ['contacts', 'opportunities', 'cases'],
    dataFlow: 'outbound',
    lastSync: '10 minutes ago',
    syncStatus: 'success'
  },
  {
    id: '3',
    name: 'QuickBooks Online',
    type: 'accounting',
    logo: 'QB',
    status: 'error',
    description: 'Accounting and financial management',
    endpoints: ['invoices', 'payments', 'expenses'],
    dataFlow: 'inbound',
    lastSync: '2 hours ago',
    syncStatus: 'error'
  },
  {
    id: '4',
    name: 'Insurance Partner API',
    type: 'insurance',
    logo: 'IP',
    status: 'pending',
    description: 'Insurance claims and policy management',
    endpoints: ['claims', 'policies', 'coverage'],
    dataFlow: 'bidirectional',
    lastSync: 'Never',
    syncStatus: 'pending'
  }
];

export const mockAPIStats: APIStats = {
  totalEndpoints: 24,
  activeEndpoints: 18,
  dailyRequests: 12450,
  averageResponseTime: 320,
  successRate: 96.8,
  errorRate: 3.2
};