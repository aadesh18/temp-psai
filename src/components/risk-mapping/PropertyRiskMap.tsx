import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  MapPin, 
  Loader2, 
  AlertTriangle,
  Activity,
  Flame,
  Cloud
} from 'lucide-react';
import { PropertyRisk, RiskLayer } from '@/pages/RiskMapping';
import { useMapboxToken } from '@/components/maintenance/team-dispatch/hooks/useMapboxToken';
import { GISLayer, gisService, SpatialAnalysisResult } from '@/services/gisService';

// Import Mapbox CSS
import 'mapbox-gl/dist/mapbox-gl.css';

interface PropertyRiskMapProps {
  propertyRisks: PropertyRisk[];
  riskLayers: RiskLayer[];
  gisLayers?: GISLayer[];
  selectedProperty: PropertyRisk | null;
  onPropertySelect: (property: PropertyRisk | null) => void;
  analysisResult?: SpatialAnalysisResult | null;
}

const PropertyRiskMap: React.FC<PropertyRiskMapProps> = ({
  propertyRisks,
  riskLayers,
  gisLayers = [],
  selectedProperty,
  onPropertySelect,
  analysisResult
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const { token, loading, error } = useMapboxToken();
  const [mapboxgl, setMapboxgl] = useState<any>(null);

  // Load Mapbox GL dynamically
  useEffect(() => {
    import('mapbox-gl').then((module) => setMapboxgl(module.default));
  }, []);

  useEffect(() => {
    if (!mapContainer.current || !token || !mapboxgl || loading) return;

    // Initialize map
    mapboxgl.accessToken = token;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-95.7129, 37.0902], // Center of US
      zoom: 4,
      projection: 'mercator'
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add property markers when map loads
    map.current.on('load', () => {
      addPropertyMarkers();
      addRiskLayers();
      addGISLayers();
    });

    return () => {
      map.current?.remove();
    };
  }, [mapboxgl, token, loading]);

  // Update markers when data changes
  useEffect(() => {
    if (map.current && map.current.isStyleLoaded()) {
      addPropertyMarkers();
    }
  }, [propertyRisks, selectedProperty]);

  // Update risk layers when toggles change
  useEffect(() => {
    if (map.current && map.current.isStyleLoaded()) {
      updateRiskLayers();
      updateGISLayers();
    }
  }, [riskLayers, gisLayers]);

  // Update analysis results
  useEffect(() => {
    if (map.current && map.current.isStyleLoaded() && analysisResult) {
      addAnalysisResult(analysisResult);
    }
  }, [analysisResult]);

  const addPropertyMarkers = () => {
    if (!map.current) return;

    // Remove existing markers
    const existingMarkers = document.querySelectorAll('.property-marker');
    existingMarkers.forEach(marker => marker.remove());

    // Add GeoJSON source for properties
    if (map.current.getSource('properties')) {
      map.current.removeSource('properties');
    }

    if (map.current.getLayer('properties-layer')) {
      map.current.removeLayer('properties-layer');
    }

    const geojsonData: GeoJSON.FeatureCollection = {
      type: 'FeatureCollection',
      features: propertyRisks.map(property => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [property.coordinates.lng, property.coordinates.lat]
        },
        properties: {
          id: property.propertyId,
          name: property.propertyName,
          address: property.address,
          riskScore: property.risks.overall,
          activeAlerts: property.activeAlerts,
          isSelected: selectedProperty?.propertyId === property.propertyId
        }
      }))
    };

    map.current.addSource('properties', {
      type: 'geojson',
      data: geojsonData
    });

    // Add property markers layer
    map.current.addLayer({
      id: 'properties-layer',
      type: 'circle',
      source: 'properties',
      paint: {
        'circle-radius': [
          'case',
          ['boolean', ['get', 'isSelected'], false],
          12,
          8
        ],
        'circle-color': [
          'case',
          ['>=', ['get', 'riskScore'], 80], '#E62727',
          ['>=', ['get', 'riskScore'], 60], '#ea580c',
          ['>=', ['get', 'riskScore'], 40], '#ca8a04',
          '#16a34a'
        ],
        'circle-stroke-width': [
          'case',
          ['boolean', ['get', 'isSelected'], false],
          3,
          2
        ],
        'circle-stroke-color': '#ffffff',
        'circle-opacity': 0.8
      }
    });

    // Add click handler
    map.current.on('click', 'properties-layer', (e: any) => {
      const feature = e.features[0];
      const propertyId = feature.properties.id;
      const property = propertyRisks.find(p => p.propertyId === propertyId);
      onPropertySelect(property || null);
    });

    // Add hover effect
    map.current.on('mouseenter', 'properties-layer', () => {
      map.current.getCanvas().style.cursor = 'pointer';
    });

    map.current.on('mouseleave', 'properties-layer', () => {
      map.current.getCanvas().style.cursor = '';
    });
  };

  const addRiskLayers = () => {
    if (!map.current) return;

    // Add weather layer (example with mock data)
    const weatherAlerts: GeoJSON.FeatureCollection = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [-100, 40],
              [-90, 40],
              [-90, 50],
              [-100, 50],
              [-100, 40]
            ]]
          },
          properties: {
            type: 'severe_weather',
            severity: 'high'
          }
        }
      ]
    };

    map.current.addSource('weather-alerts', {
      type: 'geojson',
      data: weatherAlerts
    });

    map.current.addLayer({
      id: 'weather-layer',
      type: 'fill',
      source: 'weather-alerts',
      paint: {
        'fill-color': '#3b82f6',
        'fill-opacity': 0.3
      },
      layout: {
        visibility: 'none'
      }
    });

    // Add fire risk layer (example)
    const fireRisk: GeoJSON.FeatureCollection = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [-120, 35],
              [-110, 35],
              [-110, 45],
              [-120, 45],
              [-120, 35]
            ]]
          },
          properties: {
            type: 'fire_risk',
            severity: 'extreme'
          }
        }
      ]
    };

    map.current.addSource('fire-risk', {
      type: 'geojson',
      data: fireRisk
    });

    map.current.addLayer({
      id: 'fire-layer',
      type: 'fill',
      source: 'fire-risk',
      paint: {
        'fill-color': '#E62727',
        'fill-opacity': 0.3
      },
      layout: {
        visibility: 'none'
      }
    });
  };

  const addGISLayers = () => {
    if (!map.current) return;

    gisLayers.forEach(layer => {
      const sourceId = `gis-${layer.id}`;
      const layerId = `gis-${layer.id}-layer`;

      // Add source if it doesn't exist
      if (!map.current.getSource(sourceId)) {
        if (layer.type === 'geojson' && layer.data) {
          map.current.addSource(sourceId, {
            type: 'geojson',
            data: layer.data
          });

          // Determine layer type based on geometry
          const firstFeature = layer.data.features?.[0];
          let layerType = 'fill';
          
          if (firstFeature?.geometry?.type === 'Point' || firstFeature?.geometry?.type === 'MultiPoint') {
            layerType = 'circle';
          } else if (firstFeature?.geometry?.type === 'LineString' || firstFeature?.geometry?.type === 'MultiLineString') {
            layerType = 'line';
          }

          const layerConfig: any = {
            id: layerId,
            type: layerType,
            source: sourceId,
            layout: {
              visibility: layer.visible ? 'visible' : 'none'
            }
          };

          if (layerType === 'fill') {
            layerConfig.paint = {
              'fill-color': layer.style.fillColor,
              'fill-opacity': layer.style.fillOpacity,
              'fill-outline-color': layer.style.color
            };
          } else if (layerType === 'line') {
            layerConfig.paint = {
              'line-color': layer.style.color,
              'line-width': layer.style.weight,
              'line-opacity': layer.style.opacity
            };
          } else if (layerType === 'circle') {
            layerConfig.paint = {
              'circle-color': layer.style.fillColor,
              'circle-radius': 6,
              'circle-opacity': layer.style.fillOpacity,
              'circle-stroke-color': layer.style.color,
              'circle-stroke-width': layer.style.weight
            };
          }

          map.current.addLayer(layerConfig);
        }
      }
    });
  };

  const updateGISLayers = () => {
    if (!map.current) return;

    gisLayers.forEach(layer => {
      const layerId = `gis-${layer.id}-layer`;
      if (map.current.getLayer(layerId)) {
        map.current.setLayoutProperty(
          layerId, 
          'visibility', 
          layer.visible ? 'visible' : 'none'
        );
      }
    });
  };

  const addAnalysisResult = (result: SpatialAnalysisResult) => {
    if (!map.current) return;

    const sourceId = 'analysis-result';
    const layerId = 'analysis-result-layer';

    // Remove existing analysis layer
    if (map.current.getLayer(layerId)) {
      map.current.removeLayer(layerId);
    }
    if (map.current.getSource(sourceId)) {
      map.current.removeSource(sourceId);
    }

    // Add new analysis result
    map.current.addSource(sourceId, {
      type: 'geojson',
      data: {
        type: 'Feature',
        geometry: result.geometry,
        properties: result.properties
      }
    });

    let layerConfig: any = {
      id: layerId,
      type: 'fill',
      source: sourceId,
      paint: {
        'fill-color': '#ff0000',
        'fill-opacity': 0.3,
        'fill-outline-color': '#ff0000'
      }
    };

    if (result.geometry.type === 'LineString') {
      layerConfig.type = 'line';
      layerConfig.paint = {
        'line-color': '#ff0000',
        'line-width': 3,
        'line-opacity': 0.8
      };
    } else if (result.geometry.type === 'Point') {
      layerConfig.type = 'circle';
      layerConfig.paint = {
        'circle-color': '#ff0000',
        'circle-radius': 8,
        'circle-opacity': 0.8,
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 2
      };
    }

    map.current.addLayer(layerConfig);
  };

  const updateRiskLayers = () => {
    if (!map.current) return;

    riskLayers.forEach(layer => {
      const layerId = `${layer.id}-layer`;
      if (map.current.getLayer(layerId)) {
        map.current.setLayoutProperty(
          layerId, 
          'visibility', 
          layer.enabled ? 'visible' : 'none'
        );
      }
    });
  };

  const getRiskIcon = (riskScore: number) => {
    if (riskScore >= 80) return <AlertTriangle className="h-4 w-4 text-red-500" />;
    if (riskScore >= 60) return <Activity className="h-4 w-4 text-orange-500" />;
    if (riskScore >= 40) return <Flame className="h-4 w-4 text-yellow-500" />;
    return <Cloud className="h-4 w-4 text-green-500" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/5">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />
          Loading map configuration...
        </div>
      </div>
    );
  }

  if (error || !token) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/5 p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Failed to load map configuration: {error || 'Invalid Mapbox token'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="relative h-full">
      <div 
        ref={mapContainer} 
        className="w-full h-full"
      />
      
      {/* Map Legend */}
      <Card className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm border-border/50">
        <CardContent className="p-3">
          <h4 className="text-sm font-semibold mb-2">Risk Levels</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Low Risk (0-39)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>Medium Risk (40-59)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span>High Risk (60-79)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Extreme Risk (80+)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Property Info */}
      {selectedProperty && (
        <Card className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm border-border/50 max-w-sm">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-semibold">{selectedProperty.propertyName}</h4>
                <p className="text-sm text-muted-foreground">{selectedProperty.address}</p>
              </div>
              {getRiskIcon(selectedProperty.risks.overall)}
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">
                Risk Score: {selectedProperty.risks.overall}
              </Badge>
              {selectedProperty.activeAlerts > 0 && (
                <Badge variant="destructive">
                  {selectedProperty.activeAlerts} Alert{selectedProperty.activeAlerts > 1 ? 's' : ''}
                </Badge>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>Weather: {selectedProperty.risks.weather}</div>
              <div>Fire: {selectedProperty.risks.fire}</div>
              <div>Seismic: {selectedProperty.risks.seismic}</div>
              <div>Flood: {selectedProperty.risks.flood}</div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PropertyRiskMap;