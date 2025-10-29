export const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return 'destructive';
    case 'high': return 'default';
    case 'medium': return 'secondary';
    case 'low': return 'outline';
    default: return 'outline';
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'optimal': return 'text-green-600';
    case 'good': return 'text-blue-600';
    case 'warning': return 'text-yellow-600';
    case 'critical': return 'text-red-600';
    default: return 'text-gray-600';
  }
};

export const calculateTotalSavings = (alerts: Array<{ potentialSavings: number }>) => 
  alerts.reduce((sum, alert) => sum + alert.potentialSavings, 0);

export const calculateAverageConfidence = (alerts: Array<{ confidence: number }>) => 
  alerts.reduce((sum, alert) => sum + alert.confidence, 0) / alerts.length;