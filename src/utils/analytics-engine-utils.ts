import { TrendingUp, TrendingDown, Target } from 'lucide-react';

export const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'critical': return 'text-red-400 bg-red-500/10';
    case 'high': return 'text-orange-400 bg-orange-500/10';
    case 'medium': return 'text-yellow-400 bg-yellow-500/10';
    case 'low': return 'text-green-400 bg-green-500/10';
    default: return 'text-gray-400 bg-gray-500/10';
  }
};

export const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'improving': return TrendingUp;
    case 'declining': return TrendingDown;
    default: return Target;
  }
};

export const getTrendColor = (trend: string): string => {
  switch (trend) {
    case 'improving': return 'text-green-400';
    case 'declining': return 'text-red-400';
    default: return 'text-blue-400';
  }
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString();
};