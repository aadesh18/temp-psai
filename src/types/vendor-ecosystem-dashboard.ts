export interface VendorEcosystemMetrics {
  availableVendors: number;
  avgInSITE22Score: number;
  totalJobs: number;
  estimatedSavings: number;
}

export interface EmergencyModalState {
  showEmergencyDispatch: boolean;
  showPriorityAssignment: boolean;
  showAllHandsProtocol: boolean;
}

export interface DismissalState {
  headerCardDismissed: boolean;
  emergencyCardDismissed: boolean;
}