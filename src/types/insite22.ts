
export interface InSITE22Metrics {
  vendorId: string;
  propertyId: string;
  timeframe: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  
  // Performance Metrics (1-7)
  responseTime: PerformanceData;
  resolutionTime: PerformanceData;
  serviceCompletionTime: PerformanceData;
  onTimeArrival: PerformanceData;
  attendanceRate: PerformanceData;
  downtime: PerformanceData;
  firstTimeFixRate: PerformanceData;
  
  // Customer Feedback Metrics (8-16)
  customerSatisfactionScore: FeedbackData;
  netPromoterScore: FeedbackData;
  clarityOfCommunication: FeedbackData;
  professionalismInCommunication: FeedbackData;
  easeOfScheduling: FeedbackData;
  followUpAndFeedbackLoop: FeedbackData;
  serviceQualityRating: FeedbackData;
  costTransparency: FeedbackData;
  customerEffortScore: FeedbackData;
  
  // System Analytics (17-22)
  feedbackCollectionRate: AnalyticsData;
  issueEscalationRate: AnalyticsData;
  positiveExperienceRate: AnalyticsData;
  complaintResolutionTime: AnalyticsData;
  regularStatusUpdates: AnalyticsData;
  serviceAvailability: AnalyticsData;
  
  overallScore: number;
  trend: 'improving' | 'declining' | 'stable';
  lastUpdated: string;
}

export interface PerformanceData {
  value: number;
  unit: string;
  benchmark: number;
  status: 'excellent' | 'good' | 'fair' | 'poor';
  trend: 'improving' | 'declining' | 'stable';
}

export interface FeedbackData {
  score: number; // 1-10 scale
  responses: number;
  benchmark: number;
  status: 'excellent' | 'good' | 'fair' | 'poor';
  trend: 'improving' | 'declining' | 'stable';
}

export interface AnalyticsData {
  percentage: number;
  benchmark: number;
  status: 'excellent' | 'good' | 'fair' | 'poor';
  trend: 'improving' | 'declining' | 'stable';
}

export interface PredictiveInsight {
  id: string;
  vendorId: string;
  type: 'performance_decline' | 'satisfaction_risk' | 'cost_increase' | 'availability_issue';
  severity: 'low' | 'medium' | 'high' | 'critical';
  prediction: string;
  confidence: number;
  recommendedAction: string;
  expectedImpact: string;
  timeframe: string;
  createdAt: string;
}

export interface VendorAlert {
  id: string;
  vendorId: string;
  metric: string;
  type: 'threshold_breach' | 'trend_deviation' | 'feedback_concern';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  currentValue: number;
  threshold: number;
  isActive: boolean;
  createdAt: string;
  acknowledgedAt?: string;
  acknowledgedBy?: string;
}

export interface VendorFeedback {
  id: string;
  vendorId: string;
  maintenanceRequestId: string;
  propertyId: string;
  respondentType: 'tenant' | 'manager' | 'admin';
  respondentId: string;
  
  // All 22 metrics rated 1-10
  metrics: {
    responseTime: number;
    resolutionTime: number;
    serviceCompletionTime: number;
    onTimeArrival: number;
    attendanceRate: number;
    downtime: number;
    firstTimeFixRate: number;
    customerSatisfactionScore: number;
    netPromoterScore: number;
    clarityOfCommunication: number;
    professionalismInCommunication: number;
    easeOfScheduling: number;
    followUpAndFeedbackLoop: number;
    serviceQualityRating: number;
    costTransparency: number;
    customerEffortScore: number;
    feedbackCollectionRate: number;
    issueEscalationRate: number;
    positiveExperienceRate: number;
    complaintResolutionTime: number;
    regularStatusUpdates: number;
    serviceAvailability: number;
  };
  
  comments?: string;
  wouldRecommend: boolean;
  createdAt: string;
}
