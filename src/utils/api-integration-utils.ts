import { CheckCircle, XCircle, AlertCircle, Cloud, Database, Webhook, Activity, Plug } from 'lucide-react';

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'active':
    case 'connected':
    case 'success': return 'bg-green-500/10 text-green-400 border-green-500/20';
    case 'error': return 'bg-red-500/10 text-red-400 border-red-500/20';
    case 'testing':
    case 'pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
    case 'inactive':
    case 'disconnected': return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }
};

export const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active':
    case 'connected':
    case 'success': return CheckCircle;
    case 'error': return XCircle;
    case 'testing':
    case 'pending': return AlertCircle;
    case 'inactive':
    case 'disconnected': return XCircle;
    default: return AlertCircle;
  }
};

export const getTypeIcon = (type: string) => {
  switch (type) {
    case 'rest': return Cloud;
    case 'graphql': return Database;
    case 'webhook': return Webhook;
    case 'streaming': return Activity;
    default: return Plug;
  }
};

export const getSystemLogoColor = (status: string): string => {
  switch (status) {
    case 'connected': return 'bg-green-500';
    case 'error': return 'bg-red-500';
    case 'pending': return 'bg-yellow-500';
    default: return 'bg-gray-500';
  }
};

export const calculateRateLimitUsage = (limit: number, remaining: number): number => {
  return Math.round(((limit - remaining) / limit) * 100);
};

export const formatNumber = (num: number): string => {
  return num.toLocaleString();
};