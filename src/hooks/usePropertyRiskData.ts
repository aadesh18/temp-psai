import { useState, useEffect } from 'react';
import { PropertyRisk } from '@/pages/RiskMapping';
import { useProperties } from './useProperties';
import { useRiskScores } from './useRiskScores';
import { generateRiskData } from '@/utils/riskDataGenerator';
import { calculatePortfolioStats } from '@/utils/portfolioStats';

// Re-export types for backward compatibility
export type { Property } from './useProperties';
export type { PropertyRiskScore } from './useRiskScores';

export const usePropertyRiskData = () => {
  const { properties, fetchProperties } = useProperties();
  const { riskScores, fetchRiskScores } = useRiskScores();
  const [propertyRisks, setPropertyRisks] = useState<PropertyRisk[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load all data
  const loadData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('Starting to load risk mapping data...');
      const [propertiesData, riskScoresData] = await Promise.all([
        fetchProperties(),
        fetchRiskScores()
      ]);

      console.log('Properties loaded:', propertiesData.length);
      console.log('Risk scores loaded:', riskScoresData.length);

      const risksData = generateRiskData(propertiesData, riskScoresData);
      console.log('Generated risk data:', risksData.length);
      setPropertyRisks(risksData);
    } catch (err) {
      console.error('Error loading risk data:', err);
      setError('Failed to load risk data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    properties,
    propertyRisks,
    loading,
    error,
    portfolioStats: calculatePortfolioStats(propertyRisks),
    refreshData: loadData
  };
};