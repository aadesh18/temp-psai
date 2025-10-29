import { useState, useEffect } from 'react';
import { Cloud, Activity, Flame, Waves, Zap } from 'lucide-react';
import { RiskLayer, PropertyRisk } from '@/components/risk-mapping/types';
import { gisService, GISLayer, SpatialAnalysisResult } from '@/services/gisService';

export const useRiskMappingState = () => {
  const [selectedProperty, setSelectedProperty] = useState<PropertyRisk | null>(null);
  const [riskLayers, setRiskLayers] = useState<RiskLayer[]>([
    { id: 'weather', name: 'Weather Alerts', icon: Cloud, color: 'hsl(220 100% 50%)', enabled: true, severity: 'medium' },
    { id: 'seismic', name: 'Earthquake Risk', icon: Activity, color: 'hsl(35 100% 50%)', enabled: true, severity: 'low' },
    { id: 'fire', name: 'Wildfire Risk', icon: Flame, color: 'hsl(var(--primary))', enabled: true, severity: 'high' },
    { id: 'flood', name: 'Flood Zones', icon: Waves, color: 'hsl(200 100% 50%)', enabled: false, severity: 'medium' },
    { id: 'lightning', name: 'Lightning Activity', icon: Zap, color: 'hsl(50 100% 50%)', enabled: false, severity: 'low' }
  ]);
  const [gisLayers, setGisLayers] = useState<GISLayer[]>([]);
  const [analysisResult, setAnalysisResult] = useState<SpatialAnalysisResult | null>(null);

  useEffect(() => {
    loadGISLayers();
  }, []);

  const loadGISLayers = () => {
    const defaultLayers = gisService.getDefaultGISLayers();
    setGisLayers(defaultLayers);
  };

  const toggleRiskLayer = (layerId: string) => {
    setRiskLayers(prev => prev.map(layer => 
      layer.id === layerId ? { ...layer, enabled: !layer.enabled } : layer
    ));
  };

  const handleGISLayerToggle = (layerId: string) => {
    setGisLayers(prev => prev.map(layer => 
      layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
    ));
  };

  const handleSpatialAnalysis = async (type: string, params: any) => {
    if (!selectedProperty) return;

    try {
      const coords: [number, number] = [selectedProperty.coordinates.lng, selectedProperty.coordinates.lat];
      let result: SpatialAnalysisResult;

      switch (type) {
        case 'buffer':
          result = await gisService.createBuffer(coords, params.radius || 1000);
          break;
        case 'elevation':
          result = await gisService.getElevation(coords);
          break;
        case 'distance':
          result = await gisService.calculateDistance(coords, [coords[0] + 0.01, coords[1] + 0.01]);
          break;
        default:
          return;
      }

      setAnalysisResult(result);
    } catch (error) {
      console.error('Error performing spatial analysis:', error);
    }
  };

  const handleImportGISData = async (file: File) => {
    try {
      const text = await file.text();
      const features = await gisService.importGeoJSON(text);
      
      if (features.length > 0) {
        const newLayer: GISLayer = {
          id: `imported-${Date.now()}`,
          name: file.name.replace(/\.[^/.]+$/, ""),
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features
          },
          style: {
            color: '#3388ff',
            fillColor: '#3388ff',
            fillOpacity: 0.3,
            weight: 2,
            opacity: 0.8
          },
          visible: true,
          category: 'boundaries'
        };
        
        setGisLayers(prev => [...prev, newLayer]);
      }
    } catch (error) {
      console.error('Error importing GIS data:', error);
    }
  };

  const handleExportGISData = async () => {
    try {
      const visibleLayers = gisLayers.filter(layer => layer.visible && layer.data);
      const allFeatures = visibleLayers.flatMap(layer => layer.data?.features || []);
      const geoJson = await gisService.exportGeoJSON(allFeatures);
      
      const blob = new Blob([geoJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gis-data.geojson';
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting GIS data:', error);
    }
  };

  const getRiskColor = (riskScore: number) => {
    if (riskScore >= 80) return 'hsl(0 84% 60%)'; // Red for extreme risk
    if (riskScore >= 60) return 'hsl(35 100% 50%)'; // Orange for high risk
    if (riskScore >= 40) return 'hsl(50 100% 50%)'; // Yellow for medium risk
    return 'hsl(120 60% 50%)'; // Green for low risk
  };

  const getRiskLevel = (riskScore: number) => {
    if (riskScore >= 80) return 'Extreme';
    if (riskScore >= 60) return 'High';
    if (riskScore >= 40) return 'Medium';
    return 'Low';
  };

  return {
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
  };
};