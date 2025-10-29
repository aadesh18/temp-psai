import React from 'react';
import RiskMappingLayout from '@/components/risk-mapping/RiskMappingLayout';
import { usePropertyRiskData } from '@/hooks/usePropertyRiskData';
import { useRiskMappingState } from '@/hooks/useRiskMappingState';

// Re-export types for backward compatibility
export type { RiskLayer, PropertyRisk } from '@/components/risk-mapping/types';

const RiskMapping: React.FC = () => {
  const { properties, propertyRisks, loading, error, portfolioStats, refreshData } = usePropertyRiskData();
  const {
    selectedProperty,
    setSelectedProperty,
    riskLayers,
    toggleRiskLayer,
    gisLayers,
    handleGISLayerToggle,
    analysisResult,
    handleSpatialAnalysis,
    handleImportGISData,
    handleExportGISData,
    getRiskColor,
    getRiskLevel
  } = useRiskMappingState();

  return (
    <RiskMappingLayout
      loading={loading}
      error={error}
      propertyRisks={propertyRisks}
      riskLayers={riskLayers}
      gisLayers={gisLayers}
      selectedProperty={selectedProperty}
      portfolioStats={portfolioStats}
      analysisResult={analysisResult}
      onRefreshData={refreshData}
      onToggleRiskLayer={toggleRiskLayer}
      onPropertySelect={setSelectedProperty}
      onGISLayerToggle={handleGISLayerToggle}
      onSpatialAnalysis={handleSpatialAnalysis}
      onImportGISData={handleImportGISData}
      onExportGISData={handleExportGISData}
      getRiskColor={getRiskColor}
      getRiskLevel={getRiskLevel}
    />
  );
};

export default RiskMapping;