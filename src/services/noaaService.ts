import { supabase } from '@/integrations/supabase/client';

export interface NOAAAlert {
  id: string;
  type: 'tornado' | 'hurricane' | 'flood' | 'wildfire' | 'severe_weather' | 'winter_storm';
  severity: 'minor' | 'moderate' | 'severe' | 'extreme';
  title: string;
  description: string;
  areas: string[];
  effective: string;
  expires: string;
  urgency: 'immediate' | 'expected' | 'future' | 'past';
  certainty: 'observed' | 'likely' | 'possible' | 'unlikely';
  coordinates?: [number, number][];
}

export interface WeatherStation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  state: string;
  county: string;
}

export interface WeatherData {
  stationId: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  precipitation: number;
  visibility: number;
  conditions: string;
  timestamp: string;
}

export interface ClimateData {
  location: {
    latitude: number;
    longitude: number;
  };
  historical: {
    avgTemperature: number;
    avgPrecipitation: number;
    extremeEvents: number;
  };
  projections: {
    temperatureIncrease: number;
    precipitationChange: number;
    seaLevelRise?: number;
    droughtRisk: 'low' | 'moderate' | 'high' | 'extreme';
    floodRisk: 'low' | 'moderate' | 'high' | 'extreme';
    wildfireRisk: 'low' | 'moderate' | 'high' | 'extreme';
  };
}

export interface HurricaneTrack {
  id: string;
  name: string;
  category: number;
  coordinates: Array<{
    lat: number;
    lng: number;
    timestamp: string;
    windSpeed: number;
    pressure: number;
  }>;
  forecast: Array<{
    lat: number;
    lng: number;
    timestamp: string;
    probabilityRadius: number;
  }>;
}

class NOAAService {
  private readonly NOAA_BASE_URL = 'https://api.weather.gov';
  private readonly CLIMATE_DATA_URL = 'https://www.ncei.noaa.gov/data/climate-data-online/api/v2';
  
  constructor() {
    // Initialize NOAA service
  }

  // Weather Alerts & Warnings
  async getActiveAlerts(lat: number, lng: number): Promise<NOAAAlert[]> {
    try {
      const response = await fetch(`${this.NOAA_BASE_URL}/alerts/active?point=${lat},${lng}`);
      const data = await response.json();
      
      return data.features?.map((alert: any): NOAAAlert => ({
        id: alert.id,
        type: this.mapAlertType(alert.properties.event),
        severity: this.mapSeverity(alert.properties.severity),
        title: alert.properties.headline,
        description: alert.properties.description,
        areas: alert.properties.areaDesc?.split('; ') || [],
        effective: alert.properties.effective,
        expires: alert.properties.expires,
        urgency: alert.properties.urgency?.toLowerCase() || 'future',
        certainty: alert.properties.certainty?.toLowerCase() || 'possible',
        coordinates: alert.geometry?.coordinates
      })) || [];
    } catch (error) {
      console.warn('Error fetching NOAA alerts:', error);
      return this.getMockAlerts(lat, lng);
    }
  }

  // Weather Station Data
  async getNearbyStations(lat: number, lng: number, radius: number = 50): Promise<WeatherStation[]> {
    try {
      const response = await fetch(`${this.NOAA_BASE_URL}/stations?geometry=POINT(${lng} ${lat})&radius=${radius}`);
      const data = await response.json();
      
      return data.features?.map((station: any): WeatherStation => ({
        id: station.properties.stationIdentifier,
        name: station.properties.name,
        latitude: station.geometry.coordinates[1],
        longitude: station.geometry.coordinates[0],
        elevation: station.properties.elevation?.value || 0,
        state: station.properties.state,
        county: station.properties.county
      })) || [];
    } catch (error) {
      console.warn('Error fetching weather stations:', error);
      return this.getMockStations(lat, lng);
    }
  }

  async getStationData(stationId: string): Promise<WeatherData | null> {
    try {
      const response = await fetch(`${this.NOAA_BASE_URL}/stations/${stationId}/observations/latest`);
      const data = await response.json();
      
      const obs = data.properties;
      return {
        stationId,
        temperature: this.convertCelsiusToFahrenheit(obs.temperature?.value || 0),
        humidity: obs.relativeHumidity?.value || 0,
        windSpeed: this.convertMpsToMph(obs.windSpeed?.value || 0),
        windDirection: obs.windDirection?.value || 0,
        pressure: obs.barometricPressure?.value || 0,
        precipitation: obs.precipitationLastHour?.value || 0,
        visibility: obs.visibility?.value || 0,
        conditions: obs.textDescription || 'Clear',
        timestamp: obs.timestamp
      };
    } catch (error) {
      console.warn('Error fetching station data:', error);
      return this.getMockWeatherData(stationId);
    }
  }

  // Climate Risk Assessment
  async getClimateRiskAssessment(lat: number, lng: number): Promise<ClimateData> {
    try {
      // In a real implementation, this would call NOAA's Climate Data Online API
      // For now, we'll use location-based risk modeling
      return this.generateClimateRiskModel(lat, lng);
    } catch (error) {
      console.warn('Error fetching climate data:', error);
      return this.generateClimateRiskModel(lat, lng);
    }
  }

  // Hurricane Tracking
  async getActiveHurricanes(): Promise<HurricaneTrack[]> {
    try {
      // This would connect to National Hurricane Center data feeds
      return this.getMockHurricaneData();
    } catch (error) {
      console.warn('Error fetching hurricane data:', error);
      return [];
    }
  }

  // Store weather data for property
  async storePropertyWeatherData(propertyId: string, weatherData: WeatherData, alerts: NOAAAlert[]): Promise<void> {
    try {
      // Store current weather
      await (supabase as any).from('property_weather_data').upsert({
        property_id: propertyId,
        temperature: weatherData.temperature,
        humidity: weatherData.humidity,
        wind_speed: weatherData.windSpeed,
        wind_direction: weatherData.windDirection,
        pressure: weatherData.pressure,
        precipitation: weatherData.precipitation,
        conditions: weatherData.conditions,
        recorded_at: new Date().toISOString()
      });

      // Store active alerts
      for (const alert of alerts) {
        await (supabase as any).from('property_weather_alerts').upsert({
          property_id: propertyId,
          alert_id: alert.id,
          alert_type: alert.type,
          severity: alert.severity,
          title: alert.title,
          description: alert.description,
          effective_at: alert.effective,
          expires_at: alert.expires,
          urgency: alert.urgency,
          certainty: alert.certainty
        });
      }
    } catch (error) {
      console.error('Error storing weather data:', error);
    }
  }

  // Utility methods
  private mapAlertType(event: string): NOAAAlert['type'] {
    const eventLower = event.toLowerCase();
    if (eventLower.includes('tornado')) return 'tornado';
    if (eventLower.includes('hurricane') || eventLower.includes('tropical')) return 'hurricane';
    if (eventLower.includes('flood')) return 'flood';
    if (eventLower.includes('fire')) return 'wildfire';
    if (eventLower.includes('winter') || eventLower.includes('snow') || eventLower.includes('ice')) return 'winter_storm';
    return 'severe_weather';
  }

  private mapSeverity(severity: string): NOAAAlert['severity'] {
    switch (severity?.toLowerCase()) {
      case 'extreme': return 'extreme';
      case 'severe': return 'severe';
      case 'moderate': return 'moderate';
      default: return 'minor';
    }
  }

  private convertCelsiusToFahrenheit(celsius: number): number {
    return (celsius * 9/5) + 32;
  }

  private convertMpsToMph(mps: number): number {
    return mps * 2.237;
  }

  private generateClimateRiskModel(lat: number, lng: number): ClimateData {
    // Simple risk modeling based on geographic location
    const isCoastal = Math.abs(lat) < 45 && (lng < -120 || lng > -70);
    const isDesert = lat > 25 && lat < 40 && lng > -120 && lng < -100;
    const isFloodProne = lat > 25 && lat < 35 && lng > -95 && lng < -80;
    
    return {
      location: { latitude: lat, longitude: lng },
      historical: {
        avgTemperature: 65 + (lat - 40) * -1.5,
        avgPrecipitation: isDesert ? 12 : isCoastal ? 45 : 35,
        extremeEvents: isCoastal ? 3 : isFloodProne ? 2 : 1
      },
      projections: {
        temperatureIncrease: 2.5 + (isDesert ? 1 : 0),
        precipitationChange: isDesert ? -15 : isFloodProne ? 20 : 5,
        seaLevelRise: isCoastal ? 0.8 : undefined,
        droughtRisk: isDesert ? 'extreme' : isFloodProne ? 'low' : 'moderate',
        floodRisk: isFloodProne ? 'high' : isCoastal ? 'moderate' : 'low',
        wildfireRisk: isDesert ? 'extreme' : lat > 30 ? 'high' : 'moderate'
      }
    };
  }

  // Mock data for development
  private getMockAlerts(lat: number, lng: number): NOAAAlert[] {
    return [
      {
        id: 'mock-alert-1',
        type: 'tornado',
        severity: 'severe',
        title: 'Tornado Watch',
        description: 'Conditions favorable for tornado development.',
        areas: ['Sample County'],
        effective: new Date().toISOString(),
        expires: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
        urgency: 'expected',
        certainty: 'likely'
      }
    ];
  }

  private getMockStations(lat: number, lng: number): WeatherStation[] {
    return [
      {
        id: 'MOCK001',
        name: 'Sample Weather Station',
        latitude: lat + 0.01,
        longitude: lng + 0.01,
        elevation: 1000,
        state: 'XX',
        county: 'Sample'
      }
    ];
  }

  private getMockWeatherData(stationId: string): WeatherData {
    return {
      stationId,
      temperature: 72,
      humidity: 65,
      windSpeed: 8,
      windDirection: 180,
      pressure: 1013.25,
      precipitation: 0,
      visibility: 10,
      conditions: 'Partly Cloudy',
      timestamp: new Date().toISOString()
    };
  }

  private getMockHurricaneData(): HurricaneTrack[] {
    return [
      {
        id: 'AL012024',
        name: 'Sample Hurricane',
        category: 2,
        coordinates: [
          {
            lat: 25.0,
            lng: -80.0,
            timestamp: new Date().toISOString(),
            windSpeed: 100,
            pressure: 970
          }
        ],
        forecast: [
          {
            lat: 26.0,
            lng: -81.0,
            timestamp: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            probabilityRadius: 50
          }
        ]
      }
    ];
  }
}

export const noaaService = new NOAAService();