import { 
  Thermometer, 
  Droplets, 
  Zap, 
  Wind, 
  Activity,
  Eye
} from 'lucide-react';

export const getSensorIcon = (type: string) => {
  switch (type) {
    case 'temperature': return Thermometer;
    case 'humidity': return Droplets;
    case 'power': return Zap;
    case 'water_leak': return Droplets;
    case 'vibration': return Activity;
    case 'air_quality': return Wind;
    case 'occupancy': return Eye;
    default: return Activity;
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'normal': return 'text-green-600';
    case 'warning': return 'text-yellow-600';
    case 'critical': return 'text-red-600';
    case 'offline': return 'text-gray-600';
    default: return 'text-gray-600';
  }
};

export const getStatusBadge = (status: string) => {
  switch (status) {
    case 'normal': return 'default';
    case 'warning': return 'secondary';
    case 'critical': return 'destructive';
    case 'offline': return 'outline';
    default: return 'outline';
  }
};

export const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'rising': return '↗️';
    case 'falling': return '↘️';
    case 'stable': return '→';
    default: return '→';
  }
};