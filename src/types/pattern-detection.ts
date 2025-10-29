export interface AdvancedPatternDetectionProps {
  patterns: any[];
  onRunDetection: () => void;
  isRunning?: boolean;
}

export interface PatternCorrelation {
  pattern1: string;
  pattern2: string;
  correlation: number;
  strength: 'strong' | 'moderate' | 'weak';
  co_occurrences: number;
  insight: string;
}

export interface PatternAnomaly {
  pattern_id: string;
  type: 'cost_anomaly' | 'frequency_anomaly';
  description: string;
  anomaly_score: number;
  expected_cost?: number;
  actual_cost?: number;
  expected_frequency?: number;
  actual_frequency?: number;
  severity: 'high' | 'medium' | 'low';
  recommendation: string;
}

export interface PatternCluster {
  cluster_id: string;
  property_id: string;
  pattern_type: string;
  patterns: any[];
  total_cost: number;
  avg_severity: number;
  cluster_strength: number;
  risk_category: 'high' | 'medium' | 'low';
}

export interface SeasonalPrediction {
  season: string;
  predicted_occurrences: number;
  predicted_cost: number;
  patterns_count: number;
  confidence: number;
  key_patterns: string[];
}

export type DetectionMode = 'realtime' | 'batch';
export type AnalysisAlgorithm = 'ml' | 'statistical' | 'hybrid';