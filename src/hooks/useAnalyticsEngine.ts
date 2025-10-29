import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { LossPattern, VendorPerformancePattern, AnalyticsInsight, AnalyticsMetrics, PatternAnalysis } from '@/types/analytics';

export const useAnalyticsEngine = () => {
  const [patterns, setPatterns] = useState<LossPattern[]>([]);
  const [vendorPatterns, setVendorPatterns] = useState<VendorPerformancePattern[]>([]);
  const [insights, setInsights] = useState<AnalyticsInsight[]>([]);
  const [metrics, setMetrics] = useState<AnalyticsMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPatterns = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('loss_patterns')
        .select('*')
        .order('last_occurrence', { ascending: false });

      if (error) throw error;
      setPatterns((data || []) as LossPattern[]);
    } catch (err) {
      console.error('Error fetching loss patterns:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch patterns');
    }
  }, []);

  const fetchVendorPatterns = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('vendor_performance_patterns')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setVendorPatterns((data || []) as VendorPerformancePattern[]);
    } catch (err) {
      console.error('Error fetching vendor patterns:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch vendor patterns');
    }
  }, []);

  const fetchInsights = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('analytics_insights')
        .select('*')
        .eq('status', 'new')
        .order('priority_score', { ascending: false });

      if (error) throw error;
      setInsights((data || []) as AnalyticsInsight[]);
    } catch (err) {
      console.error('Error fetching insights:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch insights');
    }
  }, []);

  const calculateMetrics = useCallback((
    patterns: LossPattern[], 
    vendorPatterns: VendorPerformancePattern[], 
    insights: AnalyticsInsight[]
  ): AnalyticsMetrics => {
    const totalPatterns = patterns.length;
    const activePatterns = patterns.filter(p => p.status === 'active').length;
    const criticalPatterns = patterns.filter(p => p.risk_level === 'critical').length;
    const potentialSavings = insights.reduce((sum, insight) => sum + insight.potential_savings, 0);
    const vendorPerformanceIssues = vendorPatterns.filter(vp => vp.action_required).length;
    
    const costliestPattern = patterns.reduce((max, pattern) => 
      pattern.total_cost > (max?.total_cost || 0) ? pattern : max, patterns[0]
    );
    
    const mostFrequentPattern = patterns.reduce((max, pattern) => 
      pattern.occurrence_count > (max?.occurrence_count || 0) ? pattern : max, patterns[0]
    );

    // Calculate trend direction based on recent pattern activity
    const recentPatterns = patterns.filter(p => {
      const lastWeek = new Date();
      lastWeek.setDate(lastWeek.getDate() - 7);
      return new Date(p.last_occurrence) > lastWeek;
    }).length;

    const previousPatterns = patterns.filter(p => {
      const twoWeeksAgo = new Date();
      const oneWeekAgo = new Date();
      twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      const occurrenceDate = new Date(p.last_occurrence);
      return occurrenceDate <= oneWeekAgo && occurrenceDate > twoWeeksAgo;
    }).length;

    let trendDirection: 'improving' | 'stable' | 'declining' = 'stable';
    if (recentPatterns > previousPatterns * 1.2) {
      trendDirection = 'declining';
    } else if (recentPatterns < previousPatterns * 0.8) {
      trendDirection = 'improving';
    }

    return {
      totalPatterns,
      activePatterns,
      criticalPatterns,
      potentialSavings,
      vendorPerformanceIssues,
      mostFrequentPattern: mostFrequentPattern?.pattern_description || 'No patterns detected',
      costliestPattern: costliestPattern?.pattern_description || 'No patterns detected',
      trendDirection
    };
  }, []);

  const generateRecommendations = useCallback((analysis: PatternAnalysis) => {
    const immediate: string[] = [];
    const shortTerm: string[] = [];
    const longTerm: string[] = [];

    // Generate immediate recommendations for critical patterns
    analysis.patterns.filter(p => p.risk_level === 'critical').forEach(pattern => {
      immediate.push(`Address critical ${pattern.pattern_type} pattern: ${pattern.pattern_description}`);
    });

    // Generate vendor-specific recommendations
    analysis.vendorPatterns.filter(vp => vp.action_required).forEach(vendorPattern => {
      if (vendorPattern.escalation_level >= 2) {
        immediate.push(`Review vendor performance for ${vendorPattern.pattern_type} issues`);
      } else {
        shortTerm.push(`Monitor vendor performance trends for ${vendorPattern.pattern_type}`);
      }
    });

    // Generate long-term strategic recommendations
    if (analysis.metrics.trendDirection === 'declining') {
      longTerm.push('Implement comprehensive preventive maintenance program');
      longTerm.push('Review and update vendor selection criteria');
    }

    if (analysis.metrics.potentialSavings > 10000) {
      shortTerm.push('Prioritize high-impact cost reduction opportunities');
    }

    return { immediate, shortTerm, longTerm };
  }, []);

  const runPatternDetection = useCallback(async () => {
    try {
      setLoading(true);
      
      // This would typically call an AI/ML service or run pattern detection algorithms
      // For now, we'll simulate pattern detection by analyzing existing loss incidents
      const { data: lossIncidents, error: lossError } = await supabase
        .from('loss_incidents')
        .select('*')
        .eq('is_active', true);

      if (lossError) throw lossError;

      // Simple pattern detection: group by property/unit and incident type
      const incidentsByLocation = (lossIncidents || []).reduce((acc, incident) => {
        const key = `${incident.property_id}-${incident.unit_number || 'common'}-${incident.type}`;
        if (!acc[key]) {
          acc[key] = [];
        }
        acc[key].push(incident);
        return acc;
      }, {} as Record<string, any[]>);

      // Create patterns for locations with multiple incidents
      const detectedPatterns = Object.entries(incidentsByLocation)
        .filter(([, incidents]) => incidents.length >= 2)
        .map(([key, incidents]) => {
          const [propertyId, unitNumber, incidentType] = key.split('-');
          const totalCost = incidents.reduce((sum, inc) => sum + (inc.estimated_damage || 0), 0);
          
          return {
            pattern_type: unitNumber === 'common' ? 'location' : 'unit',
            property_id: propertyId,
            unit_number: unitNumber === 'common' ? null : unitNumber,
            incident_type: incidentType,
            pattern_description: `Recurring ${incidentType} issues in ${unitNumber === 'common' ? 'common areas' : `Unit ${unitNumber}`}`,
            occurrence_count: incidents.length,
            total_cost: totalCost,
            average_cost: totalCost / incidents.length,
            risk_level: incidents.length >= 3 ? 'high' : 'medium',
            severity_score: Math.min(incidents.length * 2, 10),
            confidence_score: Math.min(incidents.length * 0.25, 1.0)
          };
        });

      // Insert new patterns into database
      if (detectedPatterns.length > 0) {
        const { error: insertError } = await supabase
          .from('loss_patterns')
          .upsert(detectedPatterns, { 
            onConflict: 'property_id,unit_number,incident_type',
            ignoreDuplicates: false 
          });

        if (insertError) {
          console.error('Error inserting patterns:', insertError);
        }
      }

      await fetchPatterns();
    } catch (err) {
      console.error('Error running pattern detection:', err);
      setError(err instanceof Error ? err.message : 'Pattern detection failed');
    } finally {
      setLoading(false);
    }
  }, [fetchPatterns]);

  const dismissInsight = useCallback(async (insightId: string) => {
    try {
      const { error } = await supabase
        .from('analytics_insights')
        .update({ status: 'dismissed' })
        .eq('id', insightId);

      if (error) throw error;
      await fetchInsights();
    } catch (err) {
      console.error('Error dismissing insight:', err);
      setError(err instanceof Error ? err.message : 'Failed to dismiss insight');
    }
  }, [fetchInsights]);

  const actOnInsight = useCallback(async (insightId: string) => {
    try {
      const { error } = await supabase
        .from('analytics_insights')
        .update({ status: 'acted_upon' })
        .eq('id', insightId);

      if (error) throw error;
      await fetchInsights();
    } catch (err) {
      console.error('Error acting on insight:', err);
      setError(err instanceof Error ? err.message : 'Failed to act on insight');
    }
  }, [fetchInsights]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([
          fetchPatterns(),
          fetchVendorPatterns(),
          fetchInsights()
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [fetchPatterns, fetchVendorPatterns, fetchInsights]);

  useEffect(() => {
    if (patterns.length > 0 || vendorPatterns.length > 0 || insights.length > 0) {
      const calculatedMetrics = calculateMetrics(patterns, vendorPatterns, insights);
      setMetrics(calculatedMetrics);
    }
  }, [patterns, vendorPatterns, insights, calculateMetrics]);

  const analysis: PatternAnalysis = {
    patterns,
    vendorPatterns,
    insights,
    metrics: metrics || {
      totalPatterns: 0,
      activePatterns: 0,
      criticalPatterns: 0,
      potentialSavings: 0,
      vendorPerformanceIssues: 0,
      mostFrequentPattern: 'No patterns detected',
      costliestPattern: 'No patterns detected',
      trendDirection: 'stable'
    },
    recommendations: generateRecommendations({
      patterns,
      vendorPatterns,
      insights,
      metrics: metrics || {
        totalPatterns: 0,
        activePatterns: 0,
        criticalPatterns: 0,
        potentialSavings: 0,
        vendorPerformanceIssues: 0,
        mostFrequentPattern: 'No patterns detected',
        costliestPattern: 'No patterns detected',
        trendDirection: 'stable'
      },
      recommendations: { immediate: [], shortTerm: [], longTerm: [] }
    })
  };

  return {
    analysis,
    loading,
    error,
    runPatternDetection,
    dismissInsight,
    actOnInsight,
    refreshData: () => {
      fetchPatterns();
      fetchVendorPatterns();
      fetchInsights();
    }
  };
};