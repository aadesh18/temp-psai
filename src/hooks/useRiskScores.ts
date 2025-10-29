import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface PropertyRiskScore {
  id: string;
  property_id: string;
  risk_score: number;
  structural_risk: number;
  maintenance_risk: number;
  compliance_risk: number;
  location_risk: number;
  market_risk: number;
  confidence_level: number;
  last_updated: string;
}

export const useRiskScores = () => {
  const [riskScores, setRiskScores] = useState<PropertyRiskScore[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRiskScores = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase
        .from('property_risk_scores')
        .select('*');

      if (error) throw error;
      
      setRiskScores(data || []);
      return data || [];
    } catch (err) {
      console.error('Error fetching risk scores:', err);
      setError('Failed to fetch risk scores');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    riskScores,
    loading,
    error,
    fetchRiskScores,
  };
};