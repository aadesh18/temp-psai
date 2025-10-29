import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import RiskMappingHeader from './RiskMappingHeader';
import RiskMappingContent from './RiskMappingContent';
import { PropertyRisk, RiskLayer, PortfolioStats } from './types';
import { GISLayer, SpatialAnalysisResult } from '@/services/gisService';

interface RiskMappingLayoutProps {
  loading: boolean;
  error: string | null;
  propertyRisks: PropertyRisk[];
  riskLayers: RiskLayer[];
  gisLayers: GISLayer[];
  selectedProperty: PropertyRisk | null;
  portfolioStats: PortfolioStats;
  analysisResult: SpatialAnalysisResult | null;
  onRefreshData: () => void;
  onToggleRiskLayer: (layerId: string) => void;
  onPropertySelect: (property: PropertyRisk | null) => void;
  onGISLayerToggle: (layerId: string) => void;
  onSpatialAnalysis: (type: string, params: any) => void;
  onImportGISData: (file: File) => void;
  onExportGISData: () => void;
  getRiskColor: (score: number) => string;
  getRiskLevel: (score: number) => string;
}

const RiskMappingLayout: React.FC<RiskMappingLayoutProps> = ({
  loading,
  error,
  propertyRisks,
  riskLayers,
  gisLayers,
  selectedProperty,
  portfolioStats,
  analysisResult,
  onRefreshData,
  onToggleRiskLayer,
  onPropertySelect,
  onGISLayerToggle,
  onSpatialAnalysis,
  onImportGISData,
  onExportGISData,
  getRiskColor,
  getRiskLevel
}) => {
  // Show error state if there's an error
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background via-background/95 to-muted/10">
        <div className="text-center space-y-4 glass-morphism p-8 rounded-lg shadow-3d">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto" />
          <p className="text-destructive">Error loading risk data: {error}</p>
          <Button onClick={onRefreshData} variant="outline">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background via-background/95 to-muted/10">
        <div className="text-center space-y-4 glass-morphism p-8 rounded-lg shadow-3d">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading risk assessment data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-muted/10">
      <RiskMappingHeader
        portfolioStats={portfolioStats}
        getRiskColor={getRiskColor}
        getRiskLevel={getRiskLevel}
      />
      
      <RiskMappingContent
        propertyRisks={propertyRisks}
        riskLayers={riskLayers}
        gisLayers={gisLayers}
        selectedProperty={selectedProperty}
        analysisResult={analysisResult}
        onToggleRiskLayer={onToggleRiskLayer}
        onPropertySelect={onPropertySelect}
        onGISLayerToggle={onGISLayerToggle}
        onSpatialAnalysis={onSpatialAnalysis}
        onImportGISData={onImportGISData}
        onExportGISData={onExportGISData}
      />
    </div>
  );
};

export default RiskMappingLayout;