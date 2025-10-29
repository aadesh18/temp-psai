export interface APIEndpoint {
  id: string;
  name: string;
  type: 'rest' | 'graphql' | 'webhook' | 'streaming';
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  status: 'active' | 'inactive' | 'error' | 'testing';
  authentication: 'none' | 'api_key' | 'oauth' | 'bearer' | 'basic';
  description: string;
  requestsToday: number;
  successRate: number;
  avgResponseTime: number;
  lastUsed: string;
  rateLimit: number;
  rateLimitRemaining: number;
}

export interface ExternalSystem {
  id: string;
  name: string;
  type: 'crm' | 'erp' | 'accounting' | 'property_management' | 'insurance' | 'banking';
  logo: string;
  status: 'connected' | 'disconnected' | 'error' | 'pending';
  description: string;
  endpoints: string[];
  dataFlow: 'inbound' | 'outbound' | 'bidirectional';
  lastSync: string;
  syncStatus: 'success' | 'error' | 'pending';
}

export interface APIStats {
  totalEndpoints: number;
  activeEndpoints: number;
  dailyRequests: number;
  averageResponseTime: number;
  successRate: number;
  errorRate: number;
}

export type TabType = 'endpoints' | 'systems' | 'monitoring' | 'security';