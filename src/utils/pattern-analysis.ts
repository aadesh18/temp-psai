import { PatternCorrelation, PatternAnomaly, PatternCluster, SeasonalPrediction } from '@/types/pattern-detection';

export const runCorrelationAnalysis = (patterns: any[]): PatternCorrelation[] => {
  const correlations: PatternCorrelation[] = [];
  
  // Analyze correlations between different pattern types
  const patternTypes = [...new Set(patterns.map(p => p.pattern_type))];
  
  for (let i = 0; i < patternTypes.length; i++) {
    for (let j = i + 1; j < patternTypes.length; j++) {
      const type1 = patternTypes[i];
      const type2 = patternTypes[j];
      
      const patterns1 = patterns.filter(p => p.pattern_type === type1);
      const patterns2 = patterns.filter(p => p.pattern_type === type2);
      
      // Calculate co-occurrence
      const coOccurrences = patterns1.filter(p1 => 
        patterns2.some(p2 => 
          p1.property_id === p2.property_id && 
          Math.abs(new Date(p1.last_occurrence).getTime() - new Date(p2.last_occurrence).getTime()) < 7 * 24 * 60 * 60 * 1000
        )
      ).length;
      
      const correlation = coOccurrences / Math.max(patterns1.length, patterns2.length);
      
      if (correlation > 0.2) { // Only show significant correlations
        correlations.push({
          pattern1: type1.replace('_', ' '),
          pattern2: type2.replace('_', ' '),
          correlation: correlation,
          strength: correlation > 0.7 ? 'strong' : correlation > 0.4 ? 'moderate' : 'weak',
          co_occurrences: coOccurrences,
          insight: generateCorrelationInsight(type1, type2, correlation)
        });
      }
    }
  }
  
  return correlations.sort((a, b) => b.correlation - a.correlation);
};

export const generateCorrelationInsight = (type1: string, type2: string, correlation: number): string => {
  const insights: Record<string, string> = {
    'location_unit': `${type1} and ${type2} often occur together, suggesting underlying structural or maintenance issues`,
    'vendor_incident': `Vendor performance issues correlate with specific incident types`,
    'temporal_location': `Time-based patterns suggest seasonal or usage-based correlations`,
  };
  
  return insights[`${type1}_${type2}`] || `${type1} and ${type2} show ${correlation > 0.5 ? 'strong' : 'moderate'} correlation`;
};

export const detectAnomalies = (patterns: any[]): PatternAnomaly[] => {
  const anomalies: PatternAnomaly[] = [];
  
  // Cost anomaly detection
  const costs = patterns.map(p => p.total_cost);
  const avgCost = costs.reduce((sum, cost) => sum + cost, 0) / costs.length;
  const stdDev = Math.sqrt(costs.reduce((sum, cost) => sum + Math.pow(cost - avgCost, 2), 0) / costs.length);
  
  patterns.forEach(pattern => {
    const zScore = Math.abs(pattern.total_cost - avgCost) / stdDev;
    
    if (zScore > 2) { // Significant anomaly
      anomalies.push({
        pattern_id: pattern.id,
        type: 'cost_anomaly',
        description: pattern.pattern_description,
        anomaly_score: zScore,
        expected_cost: Math.round(avgCost),
        actual_cost: pattern.total_cost,
        severity: zScore > 3 ? 'high' : 'medium',
        recommendation: `Investigate unusual cost spike in ${pattern.pattern_type.replace('_', ' ')}`
      });
    }
  });

  // Frequency anomaly detection
  const frequencies = patterns.map(p => p.occurrence_count);
  const avgFreq = frequencies.reduce((sum, freq) => sum + freq, 0) / frequencies.length;
  const freqStdDev = Math.sqrt(frequencies.reduce((sum, freq) => sum + Math.pow(freq - avgFreq, 2), 0) / frequencies.length);
  
  patterns.forEach(pattern => {
    const zScore = Math.abs(pattern.occurrence_count - avgFreq) / freqStdDev;
    
    if (zScore > 2) {
      anomalies.push({
        pattern_id: pattern.id,
        type: 'frequency_anomaly',
        description: pattern.pattern_description,
        anomaly_score: zScore,
        expected_frequency: Math.round(avgFreq),
        actual_frequency: pattern.occurrence_count,
        severity: zScore > 3 ? 'high' : 'medium',
        recommendation: `Unusual frequency pattern detected - investigate underlying causes`
      });
    }
  });

  return anomalies.sort((a, b) => b.anomaly_score - a.anomaly_score);
};

export const generateClusterAnalysis = (patterns: any[]): PatternCluster[] => {
  const clusters: Record<string, PatternCluster> = {};
  
  // Group patterns by similarity
  patterns.forEach(pattern => {
    const key = `${pattern.property_id}-${pattern.pattern_type}`;
    
    if (!clusters[key]) {
      clusters[key] = {
        cluster_id: key,
        property_id: pattern.property_id,
        pattern_type: pattern.pattern_type,
        patterns: [],
        total_cost: 0,
        avg_severity: 0,
        cluster_strength: 0,
        risk_category: 'low'
      };
    }
    
    clusters[key].patterns.push(pattern);
    clusters[key].total_cost += pattern.total_cost;
  });

  // Calculate cluster metrics
  Object.values(clusters).forEach((cluster: PatternCluster) => {
    cluster.avg_severity = cluster.patterns.reduce((sum, p) => sum + p.severity_score, 0) / cluster.patterns.length;
    cluster.cluster_strength = cluster.patterns.length / patterns.length;
    cluster.risk_category = cluster.avg_severity > 7 ? 'high' : cluster.avg_severity > 4 ? 'medium' : 'low';
  });

  return Object.values(clusters).sort((a, b) => b.total_cost - a.total_cost);
};

export const generatePredictivePatterns = (patterns: any[]): SeasonalPrediction[] => {
  const predictions: SeasonalPrediction[] = [];
  
  // Analyze temporal patterns
  const seasonalPatterns: Record<number, any[]> = {};
  
  patterns.forEach(pattern => {
    const month = new Date(pattern.last_occurrence).getMonth();
    const season = Math.floor(month / 3); // 0-3 for seasons
    
    if (!seasonalPatterns[season]) {
      seasonalPatterns[season] = [];
    }
    seasonalPatterns[season].push(pattern);
  });

  // Generate predictions based on seasonal patterns
  Object.entries(seasonalPatterns).forEach(([season, seasonPatterns]) => {
    const avgOccurrences = seasonPatterns.reduce((sum, p) => sum + p.occurrence_count, 0) / seasonPatterns.length;
    const avgCost = seasonPatterns.reduce((sum, p) => sum + p.total_cost, 0) / seasonPatterns.length;
    
    predictions.push({
      season: ['Winter', 'Spring', 'Summer', 'Fall'][parseInt(season)],
      predicted_occurrences: Math.round(avgOccurrences * 1.1), // 10% increase prediction
      predicted_cost: Math.round(avgCost * 1.1),
      patterns_count: seasonPatterns.length,
      confidence: Math.min(0.95, seasonPatterns.length / patterns.length * 2),
      key_patterns: seasonPatterns.slice(0, 3).map(p => p.pattern_type)
    });
  });

  return predictions;
};

export const getCorrelationColor = (strength: string): string => {
  switch (strength) {
    case 'strong': return 'text-red-400 bg-red-500/10';
    case 'moderate': return 'text-yellow-400 bg-yellow-500/10';
    case 'weak': return 'text-blue-400 bg-blue-500/10';
    default: return 'text-gray-400 bg-gray-500/10';
  }
};

export const getAnomalyColor = (severity: string): string => {
  return severity === 'high' ? 'text-red-400 bg-red-500/10' : 'text-orange-400 bg-orange-500/10';
};

export const getRiskCategoryColor = (category: string): string => {
  switch (category) {
    case 'high': return 'bg-red-500/10 text-red-400';
    case 'medium': return 'bg-yellow-500/10 text-yellow-400';
    case 'low': return 'bg-green-500/10 text-green-400';
    default: return 'bg-gray-500/10 text-gray-400';
  }
};