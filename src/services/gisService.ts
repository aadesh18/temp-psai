import { supabase } from '@/integrations/supabase/client';

export interface GISLayer {
  id: string;
  name: string;
  type: 'geojson' | 'shapefile' | 'kml' | 'wms' | 'tile';
  url?: string;
  data?: any;
  style: {
    color: string;
    fillColor: string;
    fillOpacity: number;
    weight: number;
    opacity: number;
  };
  visible: boolean;
  category: 'infrastructure' | 'demographics' | 'environment' | 'boundaries' | 'hazards' | 'utilities';
}

export interface SpatialAnalysisResult {
  type: 'buffer' | 'intersection' | 'distance' | 'area' | 'elevation';
  geometry: any;
  properties: Record<string, any>;
  measurements?: {
    area?: number;
    perimeter?: number;
    distance?: number;
    elevation?: number;
  };
}

export interface GISFeature {
  id: string;
  type: 'Feature';
  geometry: {
    type: 'Point' | 'LineString' | 'Polygon' | 'MultiPoint' | 'MultiLineString' | 'MultiPolygon';
    coordinates: number[] | number[][] | number[][][];
  };
  properties: Record<string, any>;
}

class GISService {
  private readonly USGS_ELEVATION_URL = 'https://elevation-api.io/api/elevation';
  private readonly CENSUS_API_BASE = 'https://api.census.gov/data/2021/acs/acs5';
  private readonly OSM_OVERPASS_API = 'https://overpass-api.de/api/interpreter';

  // Get default GIS layers
  getDefaultGISLayers(): GISLayer[] {
    return [
      {
        id: 'flood-zones',
        name: 'FEMA Flood Zones',
        type: 'wms',
        url: 'https://hazards.fema.gov/gis/nfhl/services/public/NFHL/MapServer/WMSServer',
        style: {
          color: '#0066cc',
          fillColor: '#0066cc',
          fillOpacity: 0.3,
          weight: 2,
          opacity: 0.8
        },
        visible: false,
        category: 'hazards'
      },
      {
        id: 'earthquake-faults',
        name: 'Earthquake Fault Lines',
        type: 'geojson',
        data: this.getMockFaultLines(),
        style: {
          color: '#ff6600',
          fillColor: '#ff6600',
          fillOpacity: 0.1,
          weight: 3,
          opacity: 1
        },
        visible: false,
        category: 'hazards'
      },
      {
        id: 'transportation',
        name: 'Transportation Network',
        type: 'geojson',
        data: this.getMockTransportationData(),
        style: {
          color: '#333333',
          fillColor: '#333333',
          fillOpacity: 0.1,
          weight: 2,
          opacity: 0.8
        },
        visible: false,
        category: 'infrastructure'
      },
      {
        id: 'census-tracts',
        name: 'Census Tracts',
        type: 'geojson',
        data: this.getMockCensusTracts(),
        style: {
          color: '#9932cc',
          fillColor: '#9932cc',
          fillOpacity: 0.1,
          weight: 1,
          opacity: 0.6
        },
        visible: false,
        category: 'demographics'
      },
      {
        id: 'land-use',
        name: 'Land Use Zones',
        type: 'geojson',
        data: this.getMockLandUseData(),
        style: {
          color: '#228b22',
          fillColor: '#228b22',
          fillOpacity: 0.2,
          weight: 1,
          opacity: 0.7
        },
        visible: false,
        category: 'environment'
      },
      {
        id: 'utilities',
        name: 'Utility Infrastructure',
        type: 'geojson',
        data: this.getMockUtilitiesData(),
        style: {
          color: '#ffa500',
          fillColor: '#ffa500',
          fillOpacity: 0.3,
          weight: 2,
          opacity: 0.8
        },
        visible: false,
        category: 'utilities'
      }
    ];
  }

  // Spatial Analysis Functions
  async createBuffer(coordinates: [number, number], radiusMeters: number): Promise<SpatialAnalysisResult> {
    // Create buffer around point (simplified implementation)
    const radiusDegrees = radiusMeters / 111000; // Rough conversion to degrees
    const bufferCoords: number[][] = [];
    
    for (let i = 0; i <= 360; i += 10) {
      const angle = (i * Math.PI) / 180;
      const lat = coordinates[1] + radiusDegrees * Math.cos(angle);
      const lng = coordinates[0] + radiusDegrees * Math.sin(angle);
      bufferCoords.push([lng, lat]);
    }
    
    return {
      type: 'buffer',
      geometry: {
        type: 'Polygon',
        coordinates: [bufferCoords]
      },
      properties: {
        radius: radiusMeters,
        center: coordinates
      },
      measurements: {
        area: Math.PI * Math.pow(radiusMeters, 2)
      }
    };
  }

  async calculateDistance(point1: [number, number], point2: [number, number]): Promise<SpatialAnalysisResult> {
    const R = 6371000; // Earth's radius in meters
    const lat1Rad = (point1[1] * Math.PI) / 180;
    const lat2Rad = (point2[1] * Math.PI) / 180;
    const deltaLatRad = ((point2[1] - point1[1]) * Math.PI) / 180;
    const deltaLngRad = ((point2[0] - point1[0]) * Math.PI) / 180;

    const a = Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
             Math.cos(lat1Rad) * Math.cos(lat2Rad) *
             Math.sin(deltaLngRad / 2) * Math.sin(deltaLngRad / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return {
      type: 'distance',
      geometry: {
        type: 'LineString',
        coordinates: [point1, point2]
      },
      properties: {
        point1,
        point2
      },
      measurements: {
        distance
      }
    };
  }

  async getElevation(coordinates: [number, number]): Promise<SpatialAnalysisResult> {
    try {
      const response = await fetch(
        `${this.USGS_ELEVATION_URL}?points=${coordinates[1]},${coordinates[0]}`
      );
      const data = await response.json();
      
      return {
        type: 'elevation',
        geometry: {
          type: 'Point',
          coordinates
        },
        properties: {
          elevation: data.elevations?.[0]?.elevation || 0,
          source: 'USGS'
        },
        measurements: {
          elevation: data.elevations?.[0]?.elevation || 0
        }
      };
    } catch (error) {
      // Mock elevation data
      return {
        type: 'elevation',
        geometry: {
          type: 'Point',
          coordinates
        },
        properties: {
          elevation: Math.floor(Math.random() * 1000) + 100,
          source: 'Mock'
        },
        measurements: {
          elevation: Math.floor(Math.random() * 1000) + 100
        }
      };
    }
  }

  async getCensusData(coordinates: [number, number]): Promise<any> {
    try {
      // This would normally query the Census API for demographic data
      // For now, return mock data
      return {
        population: Math.floor(Math.random() * 5000) + 1000,
        medianIncome: Math.floor(Math.random() * 50000) + 30000,
        housingUnits: Math.floor(Math.random() * 2000) + 500,
        tract: `${Math.floor(Math.random() * 9999)}.${Math.floor(Math.random() * 99)}`
      };
    } catch (error) {
      console.warn('Error fetching census data:', error);
      return null;
    }
  }

  async getNearbyInfrastructure(coordinates: [number, number], radius: number = 1000): Promise<GISFeature[]> {
    // Mock infrastructure data - in real implementation, this would query OSM or other APIs
    const features: GISFeature[] = [];
    
    // Generate mock hospitals
    for (let i = 0; i < 3; i++) {
      features.push({
        id: `hospital-${i}`,
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [
            coordinates[0] + (Math.random() - 0.5) * 0.02,
            coordinates[1] + (Math.random() - 0.5) * 0.02
          ]
        },
        properties: {
          type: 'hospital',
          name: `Hospital ${i + 1}`,
          category: 'healthcare'
        }
      });
    }

    // Generate mock schools
    for (let i = 0; i < 5; i++) {
      features.push({
        id: `school-${i}`,
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [
            coordinates[0] + (Math.random() - 0.5) * 0.03,
            coordinates[1] + (Math.random() - 0.5) * 0.03
          ]
        },
        properties: {
          type: 'school',
          name: `School ${i + 1}`,
          category: 'education'
        }
      });
    }

    return features;
  }

  // Import/Export Functions
  async exportGeoJSON(features: GISFeature[]): Promise<string> {
    const featureCollection = {
      type: 'FeatureCollection',
      features
    };
    return JSON.stringify(featureCollection, null, 2);
  }

  async importGeoJSON(geoJsonString: string): Promise<GISFeature[]> {
    try {
      const data = JSON.parse(geoJsonString);
      if (data.type === 'FeatureCollection') {
        return data.features;
      } else if (data.type === 'Feature') {
        return [data];
      }
      return [];
    } catch (error) {
      console.error('Error importing GeoJSON:', error);
      return [];
    }
  }

  // Mock data generators
  private getMockFaultLines(): any {
    return {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [-118.5, 34.0],
              [-118.3, 34.1],
              [-118.1, 34.2]
            ]
          },
          properties: {
            name: 'San Andreas Fault',
            type: 'major_fault',
            lastActivity: '1857'
          }
        }
      ]
    };
  }

  private getMockTransportationData(): any {
    return {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [-118.4, 34.0],
              [-118.2, 34.0],
              [-118.0, 34.0]
            ]
          },
          properties: {
            name: 'Interstate 10',
            type: 'highway',
            lanes: 6
          }
        }
      ]
    };
  }

  private getMockCensusTracts(): any {
    return {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [-118.5, 34.0],
              [-118.3, 34.0],
              [-118.3, 34.2],
              [-118.5, 34.2],
              [-118.5, 34.0]
            ]]
          },
          properties: {
            GEOID: '06037137000',
            population: 4500,
            medianIncome: 65000
          }
        }
      ]
    };
  }

  private getMockLandUseData(): any {
    return {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [-118.4, 34.1],
              [-118.2, 34.1],
              [-118.2, 34.3],
              [-118.4, 34.3],
              [-118.4, 34.1]
            ]]
          },
          properties: {
            landUse: 'residential',
            zoning: 'R1',
            density: 'low'
          }
        }
      ]
    };
  }

  private getMockUtilitiesData(): any {
    return {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [-118.3, 34.1]
          },
          properties: {
            type: 'power_plant',
            name: 'Central Power Station',
            capacity: '500MW'
          }
        }
      ]
    };
  }
}

export const gisService = new GISService();