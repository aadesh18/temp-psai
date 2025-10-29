export interface VendorDispatchMetrics {
  totalVendors: number;
  activeDispatches: number;
  avgResponseTime: number;
  predictedSavings: number;
  preventedIncidents: number;
  aiAccuracy: number;
}

export interface AIDispatchEngineProps {
  metrics: VendorDispatchMetrics;
  onPredictiveAlert: (alert: any) => void;
}

export interface PredictiveRecommendation {
  id: string;
  vendorId: string;
  vendorName: string;
  confidence: number;
  estimatedArrival: string;
  costOptimization: number;
  preventionPotential: number;
  reasons: string[];
}

export interface PredictiveAlert {
  message: string;
  confidence: number;
  savings: number;
}