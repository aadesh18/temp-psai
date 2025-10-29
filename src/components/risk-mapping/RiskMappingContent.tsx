import React from 'react';
import PropertyRiskMap from './PropertyRiskMap';
import GISLayersPanel from './GISLayersPanel';
import RiskLayerControls from './RiskLayerControls';
import RiskAnalyticsSidebar from './RiskAnalyticsSidebar';
import { PropertyRisk, RiskLayer } from './types';
import { GISLayer, SpatialAnalysisResult } from '@/services/gisService';

interface RiskMappingContentProps {
  propertyRisks: PropertyRisk[];
  riskLayers: RiskLayer[];
  gisLayers: GISLayer[];
  selectedProperty: PropertyRisk | null;
  analysisResult: SpatialAnalysisResult | null;
  onToggleRiskLayer: (layerId: string) => void;
  onPropertySelect: (property: PropertyRisk | null) => void;
  onGISLayerToggle: (layerId: string) => void;
  onSpatialAnalysis: (type: string, params: any) => void;
  onImportGISData: (file: File) => void;
  onExportGISData: () => void;
}

const RiskMappingContent: React.FC<RiskMappingContentProps> = ({
  propertyRisks,
  riskLayers,
  gisLayers,
  selectedProperty,
  analysisResult,
  onToggleRiskLayer,
  onPropertySelect,
  onGISLayerToggle,
  onSpatialAnalysis,
  onImportGISData,
  onExportGISData
}) => {
  return (
    <div className="flex flex-col lg:flex-row min-h-0 flex-1">
      {/* Mobile Map First */}
      <div className="order-1 lg:order-2 flex-1 relative min-h-[400px] lg:min-h-0">
        <PropertyRiskMap
          propertyRisks={propertyRisks}
          riskLayers={riskLayers}
          gisLayers={gisLayers}
          selectedProperty={selectedProperty}
          onPropertySelect={onPropertySelect}
          analysisResult={analysisResult}
        />
      </div>

      {/* Risk Layer Controls */}
      <div className="order-2 lg:order-1 w-full lg:w-80 max-h-[300px] lg:max-h-none glass-morphism border-r border-border/50 overflow-y-auto">
        <RiskLayerControls
          riskLayers={riskLayers}
          onToggleLayer={onToggleRiskLayer}
          propertyRisks={propertyRisks}
          selectedProperty={selectedProperty}
          onPropertySelect={onPropertySelect}
        />
      </div>

      {/* GIS Layers Panel - Hidden on mobile by default */}
      <div className="order-3 hidden lg:block w-80 glass-morphism border-r border-border/50 overflow-y-auto">
        <GISLayersPanel
          gisLayers={gisLayers}
          onToggleLayer={onGISLayerToggle}
          onAnalysis={onSpatialAnalysis}
          onImportData={onImportGISData}
          onExportData={onExportGISData}
        />
      </div>

      {/* Risk Analytics Sidebar */}
      {selectedProperty && (
        <div className="order-4 w-full lg:w-96 max-h-[400px] lg:max-h-none glass-morphism border-l border-border/50 overflow-y-auto">
          <RiskAnalyticsSidebar
            property={selectedProperty}
            onClose={() => onPropertySelect(null)}
          />
        </div>
      )}
    </div>
  );
};

export default RiskMappingContent;