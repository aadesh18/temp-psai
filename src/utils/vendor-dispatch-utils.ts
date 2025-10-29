export const getAvailabilityColor = (availability: string): string => {
  switch (availability) {
    case 'available': return 'text-green-600';
    case 'busy': return 'text-yellow-600';
    case 'off-duty': return 'text-red-600';
    default: return 'text-gray-600';
  }
};

export const getAvailabilityBadge = (availability: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
  switch (availability) {
    case 'available': return 'default';
    case 'busy': return 'secondary';
    case 'off-duty': return 'destructive';
    default: return 'outline';
  }
};

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'urgent': return 'text-red-600 bg-red-50 border-red-200';
    case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'low': return 'text-green-600 bg-green-50 border-green-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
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

export const formatDuration = (hours: number): string => {
  if (hours < 1) {
    return `${Math.round(hours * 60)} min`;
  }
  return `${hours}h`;
};