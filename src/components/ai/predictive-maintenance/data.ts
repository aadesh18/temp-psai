import { PredictiveAlert, EquipmentHealth } from './types';

export const mockPredictiveAlerts: PredictiveAlert[] = [
  {
    id: '1',
    equipmentId: 'hvac-001',
    equipmentName: 'HVAC Unit - Building A',
    predictedFailureDate: '2024-02-15',
    confidence: 87,
    severity: 'high',
    estimatedCost: 8500,
    preventiveCost: 1200,
    potentialSavings: 7300,
    recommended_action: 'Replace compressor bearings and perform full system cleaning',
    aiReasoning: [
      'Vibration patterns indicate bearing wear at 78% degradation',
      'Energy consumption increased 23% over past 90 days',
      'Similar units failed after 14-16 days with current signature'
    ]
  },
  {
    id: '2',
    equipmentId: 'pump-003',
    equipmentName: 'Water Pump - Main System',
    predictedFailureDate: '2024-03-02',
    confidence: 92,
    severity: 'critical',
    estimatedCost: 12000,
    preventiveCost: 800,
    potentialSavings: 11200,
    recommended_action: 'Immediate impeller inspection and seal replacement',
    aiReasoning: [
      'Pressure fluctuations match pre-failure pattern (94% correlation)',
      'Flow rate degraded 31% - critical threshold reached',
      'Acoustic analysis shows cavitation onset'
    ]
  }
];

export const mockEquipmentHealth: EquipmentHealth[] = [
  {
    id: 'hvac-001',
    name: 'HVAC Unit - Building A',
    location: 'Rooftop - Section A',
    healthScore: 67,
    status: 'warning',
    lastMaintenance: '2024-01-15',
    nextPredictedMaintenance: '2024-02-15',
    utilizationRate: 89,
    efficiencyTrend: -12
  },
  {
    id: 'elevator-001',
    name: 'Passenger Elevator #1',
    location: 'Main Lobby',
    healthScore: 91,
    status: 'optimal',
    lastMaintenance: '2024-01-28',
    nextPredictedMaintenance: '2024-04-15',
    utilizationRate: 76,
    efficiencyTrend: 3
  },
  {
    id: 'pump-003',
    name: 'Water Pump - Main System',
    location: 'Basement Mechanical Room',
    healthScore: 43,
    status: 'critical',
    lastMaintenance: '2024-01-10',
    nextPredictedMaintenance: '2024-02-01',
    utilizationRate: 95,
    efficiencyTrend: -28
  }
];