export interface VendorProfile {
  id: string;
  name: string;
  rating: number;
  specialties: string[];
  location: { lat: number; lng: number; address: string };
  currentLocation: { lat: number; lng: number };
  availability: 'available' | 'busy' | 'off-duty';
  estimatedArrival: number; // minutes
  completionRate: number;
  avgResponseTime: number; // hours
  costEfficiency: number; // score out of 100
  qualityScore: number;
  currentJobs: number;
  maxCapacity: number;
  performanceMetrics: {
    revenueThisMonth: number;
    jobsCompleted: number;
    customerSatisfaction: number;
    onTimePerformance: number;
  };
}

export interface SmartRecommendation {
  vendorId: string;
  matchScore: number;
  reasons: string[];
  estimatedCost: number;
  estimatedDuration: number;
  aiConfidence: number;
  riskFactors: string[];
  optimizationBenefits: string[];
}

export interface JobRequest {
  id: string;
  type: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  location: string;
  requestedAt: string;
  affectedUnits: number;
  estimatedImpact: 'low' | 'medium' | 'high';
  description?: string;
}