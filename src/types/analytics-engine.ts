export interface AnalyticsEngineProps {
  analysis: any;
  loading: boolean;
  error?: string;
  runPatternDetection: () => void;
  dismissInsight: (id: string) => void;
  actOnInsight: (id: string) => void;
  refreshData: () => void;
}

export interface Pattern {
  id: string;
  risk_level: 'critical' | 'high' | 'medium' | 'low';
  pattern_type: string;
  pattern_description: string;
  occurrence_count: number;
  total_cost: number;
  average_cost: number;
  confidence_score: number;
  status: string;
  first_detected: string;
  intervention_recommended?: string;
}

export interface Insight {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  insight_type: string;
  title: string;
  description: string;
  recommendations: string[];
  priority_score: number;
  potential_savings: number;
  confidence_level: number;
}

export interface AnalyticsMetrics {
  totalPatterns: number;
  criticalPatterns: number;
  potentialSavings: number;
  vendorPerformanceIssues: number;
  trendDirection: 'improving' | 'declining' | 'stable';
}

export interface Recommendations {
  immediate: string[];
  shortTerm: string[];
  longTerm: string[];
}

export type TabType = 'overview' | 'heatmap' | 'trends' | 'patterns' | 'vendors' | 'predictive' | 'insights' | 'automation' | 'realtime' | 'integration' | 'reporting' | 'dashboard';