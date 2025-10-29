export interface IoTSensor {
  id: string;
  name: string;
  type: 'temperature' | 'humidity' | 'air_quality' | 'water_leak' | 'vibration' | 'power' | 'occupancy';
  location: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical' | 'offline';
  batteryLevel: number;
  signalStrength: number;
  lastUpdate: string;
  thresholds: {
    warning: { min: number; max: number };
    critical: { min: number; max: number };
  };
  trend: 'stable' | 'rising' | 'falling';
}

export interface AutomatedAction {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  lastTriggered: string | null;
  successRate: number;
}