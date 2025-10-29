export interface VendorDispatchMetrics {
  totalVendors: number;
  activeDispatches: number;
  avgResponseTime: number;
  predictedSavings: number;
  preventedIncidents: number;
  aiAccuracy: number;
}

export interface RevolutionaryVendorDispatchProps {
  onEmergencyDispatch?: () => void;
  onPredictiveAlert?: (alert: any) => void;
}