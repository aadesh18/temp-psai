export interface LossPattern {
  id: string;
  pattern_type: 'location' | 'unit' | 'vendor' | 'incident_type' | 'temporal' | 'cost_threshold';
  property_id?: string;
  unit_number?: string;
  vendor_id?: string;
  incident_type?: string;
  pattern_description: string;
  occurrence_count: number;
  first_detected: string;
  last_occurrence: string;
  severity_score: number;
  total_cost: number;
  average_cost: number;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'monitoring' | 'resolved' | 'escalated';
  intervention_recommended?: string;
  predicted_next_occurrence?: string;
  confidence_score: number;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface VendorPerformancePattern {
  id: string;
  vendor_id: string;
  property_id?: string;
  pattern_type: 'repeat_service' | 'quality_decline' | 'response_time' | 'cost_escalation' | 'failure_rate';
  incident_count: number;
  time_period_days: number;
  performance_trend: 'improving' | 'stable' | 'declining' | 'critical';
  impact_score: number;
  cost_impact: number;
  recommendation?: string;
  action_required: boolean;
  escalation_level: number;
  related_loss_pattern_ids: string[];
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface AnalyticsInsight {
  id: string;
  insight_type: 'pattern_detected' | 'cost_anomaly' | 'vendor_performance' | 'predictive_alert' | 'intervention_opportunity';
  severity: 'low' | 'medium' | 'high' | 'critical';
  property_id?: string;
  related_entity_type?: 'loss_incident' | 'vendor' | 'unit' | 'building';
  related_entity_id?: string;
  title: string;
  description: string;
  recommendations: string[];
  potential_savings: number;
  confidence_level: number;
  priority_score: number;
  status: 'new' | 'reviewed' | 'acted_upon' | 'dismissed';
  reviewed_by?: string;
  reviewed_at?: string;
  expires_at?: string;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface PatternDetectionRule {
  id: string;
  rule_name: string;
  rule_type: 'frequency' | 'cost' | 'location' | 'vendor' | 'temporal';
  conditions: Record<string, any>;
  threshold_values: Record<string, any>;
  is_active: boolean;
  severity_level: 'low' | 'medium' | 'high' | 'critical';
  auto_create_tasks: boolean;
  notification_settings: Record<string, any>;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface AnalyticsMetrics {
  totalPatterns: number;
  activePatterns: number;
  criticalPatterns: number;
  potentialSavings: number;
  vendorPerformanceIssues: number;
  mostFrequentPattern: string;
  costliestPattern: string;
  trendDirection: 'improving' | 'stable' | 'declining';
}

export interface PatternAnalysis {
  patterns: LossPattern[];
  vendorPatterns: VendorPerformancePattern[];
  insights: AnalyticsInsight[];
  metrics: AnalyticsMetrics;
  recommendations: {
    immediate: string[];
    shortTerm: string[];
    longTerm: string[];
  };
}