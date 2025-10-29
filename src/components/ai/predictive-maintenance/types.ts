export interface PredictiveAlert {
  id: string;
  equipmentId: string;
  equipmentName: string;
  predictedFailureDate: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: number;
  preventiveCost: number;
  potentialSavings: number;
  recommended_action: string;
  aiReasoning: string[];
}

export interface EquipmentHealth {
  id: string;
  name: string;
  location: string;
  healthScore: number;
  status: 'optimal' | 'good' | 'warning' | 'critical';
  lastMaintenance: string;
  nextPredictedMaintenance: string;
  utilizationRate: number;
  efficiencyTrend: number;
}