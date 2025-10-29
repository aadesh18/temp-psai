import { IoTSensor, AutomatedAction } from '@/types/iot-integration';

export const mockSensors: IoTSensor[] = [
  {
    id: 'temp-001',
    name: 'HVAC Temperature Monitor',
    type: 'temperature',
    location: 'Building A - Floor 3',
    value: 72.5,
    unit: '°F',
    status: 'normal',
    batteryLevel: 87,
    signalStrength: 95,
    lastUpdate: '2 minutes ago',
    thresholds: {
      warning: { min: 68, max: 78 },
      critical: { min: 65, max: 82 }
    },
    trend: 'stable'
  },
  {
    id: 'humid-001',
    name: 'Humidity Sensor',
    type: 'humidity',
    location: 'Building A - Floor 3',
    value: 68,
    unit: '%',
    status: 'warning',
    batteryLevel: 76,
    signalStrength: 89,
    lastUpdate: '1 minute ago',
    thresholds: {
      warning: { min: 30, max: 60 },
      critical: { min: 20, max: 70 }
    },
    trend: 'rising'
  },
  {
    id: 'leak-001',
    name: 'Water Leak Detector',
    type: 'water_leak',
    location: 'Basement - Pump Room',
    value: 0,
    unit: 'detected',
    status: 'normal',
    batteryLevel: 94,
    signalStrength: 78,
    lastUpdate: '30 seconds ago',
    thresholds: {
      warning: { min: 0, max: 0 },
      critical: { min: 1, max: 1 }
    },
    trend: 'stable'
  },
  {
    id: 'vib-001',
    name: 'Pump Vibration Monitor',
    type: 'vibration',
    location: 'Basement - Pump Room',
    value: 2.8,
    unit: 'mm/s',
    status: 'critical',
    batteryLevel: 45,
    signalStrength: 72,
    lastUpdate: '15 seconds ago',
    thresholds: {
      warning: { min: 0, max: 2.0 },
      critical: { min: 0, max: 3.0 }
    },
    trend: 'rising'
  },
  {
    id: 'power-001',
    name: 'Electrical Panel Monitor',
    type: 'power',
    location: 'Building A - Electrical Room',
    value: 127.3,
    unit: 'kW',
    status: 'normal',
    batteryLevel: 91,
    signalStrength: 98,
    lastUpdate: '1 minute ago',
    thresholds: {
      warning: { min: 80, max: 150 },
      critical: { min: 60, max: 180 }
    },
    trend: 'stable'
  }
];

export const mockAutomatedActions: AutomatedAction[] = [
  {
    id: 'action-001',
    name: 'HVAC Auto-Adjustment',
    trigger: 'Temperature > 78°F for 10 minutes',
    action: 'Automatically adjust thermostat and notify maintenance',
    enabled: true,
    lastTriggered: '3 hours ago',
    successRate: 94
  },
  {
    id: 'action-002',
    name: 'Water Leak Emergency Response',
    trigger: 'Water leak detected',
    action: 'Shut off main water valve and dispatch emergency team',
    enabled: true,
    lastTriggered: null,
    successRate: 100
  },
  {
    id: 'action-003',
    name: 'High Vibration Alert',
    trigger: 'Vibration > 2.5 mm/s',
    action: 'Create urgent work order and alert senior technician',
    enabled: true,
    lastTriggered: '12 minutes ago',
    successRate: 89
  },
  {
    id: 'action-004',
    name: 'Power Anomaly Detection',
    trigger: 'Power consumption variance > 20%',
    action: 'Log event and schedule electrical inspection',
    enabled: false,
    lastTriggered: '2 days ago',
    successRate: 76
  }
];