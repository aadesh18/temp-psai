export const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'critical': return 'bg-red-600 text-white';
    case 'high': return 'bg-orange-500 text-white';
    case 'medium': return 'bg-yellow-500 text-white';
    case 'low': return 'bg-blue-500 text-white';
    default: return 'bg-gray-500 text-white';
  }
};

export const getBusinessImpactColor = (impact: string): string => {
  switch (impact) {
    case 'severe': return 'text-red-700 bg-red-100';
    case 'moderate': return 'text-orange-700 bg-orange-100';
    case 'minimal': return 'text-green-700 bg-green-100';
    default: return 'text-gray-700 bg-gray-100';
  }
};

export const formatEmergencyType = (type: string): string => {
  return type.toUpperCase() + ' EMERGENCY';
};