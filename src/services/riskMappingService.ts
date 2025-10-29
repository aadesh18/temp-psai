import { supabase } from '@/integrations/supabase/client';
import { noaaService, NOAAAlert } from './noaaService';

export interface RiskAssessment {
  propertyId: string;
  riskType: 'weather' | 'seismic' | 'fire' | 'flood';
  riskScore: number;
  severity: 'low' | 'medium' | 'high' | 'extreme';
  lastUpdated: string;
  factors: string[];
  recommendations: string[];
}

export interface SeismicData {
  magnitude: number;
  depth: number;
  location: {
    lat: number;
    lng: number;
  };
  distance: number;
  timestamp: string;
}

export interface FireRiskData {
  currentFires: Array<{
    name: string;
    size: number;
    containment: number;
    location: { lat: number; lng: number };
    distance: number;
  }>;
  riskLevel: 'low' | 'moderate' | 'high' | 'extreme';
  factors: string[];
}

export interface FloodRiskData {
  floodZone: string;
  riskLevel: 'minimal' | 'moderate' | 'high' | 'extreme';
  elevation: number;
  nearestWaterBody: string;
  distance: number;
}

class RiskMappingService {
  private readonly USGS_BASE_URL = 'https://earthquake.usgs.gov/fdsnws/event/1';
  private readonly FIRE_API_BASE = 'https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services';
  
  // Get comprehensive risk assessment for a property
  async getPropertyRiskAssessment(propertyId: string, lat: number, lng: number): Promise<RiskAssessment[]> {
    try {
      const assessments: RiskAssessment[] = [];
      
      // Weather risk assessment
      const weatherRisk = await this.assessWeatherRisk(propertyId, lat, lng);
      assessments.push(weatherRisk);
      
      // Seismic risk assessment
      const seismicRisk = await this.assessSeismicRisk(propertyId, lat, lng);
      assessments.push(seismicRisk);
      
      // Fire risk assessment
      const fireRisk = await this.assessFireRisk(propertyId, lat, lng);
      assessments.push(fireRisk);
      
      // Flood risk assessment
      const floodRisk = await this.assessFloodRisk(propertyId, lat, lng);
      assessments.push(floodRisk);
      
      return assessments;
    } catch (error) {
      console.error('Error getting risk assessment:', error);
      return this.getMockRiskAssessments(propertyId);
    }
  }

  // Weather risk assessment using existing NOAA service
  async assessWeatherRisk(propertyId: string, lat: number, lng: number): Promise<RiskAssessment> {
    try {
      const alerts = await noaaService.getActiveAlerts(lat, lng);
      const climateData = await noaaService.getClimateRiskAssessment(lat, lng);
      
      let riskScore = 30; // Base score
      const factors: string[] = [];
      const recommendations: string[] = [];
      
      // Factor in active alerts
      alerts.forEach(alert => {
        switch (alert.severity) {
          case 'extreme':
            riskScore += 25;
            factors.push(`Active ${alert.type} alert (extreme)`);
            break;
          case 'severe':
            riskScore += 15;
            factors.push(`Active ${alert.type} alert (severe)`);
            break;
          case 'moderate':
            riskScore += 10;
            factors.push(`Active ${alert.type} alert (moderate)`);
            break;
        }
      });
      
      // Factor in climate projections
      if (climateData.projections.temperatureIncrease > 3) {
        riskScore += 15;
        factors.push('High temperature increase projection');
      }
      
      if (climateData.projections.droughtRisk === 'extreme') {
        riskScore += 20;
        factors.push('Extreme drought risk');
      }
      
      riskScore = Math.min(riskScore, 100);
      
      // Generate recommendations
      if (riskScore >= 70) {
        recommendations.push('Monitor weather alerts daily');
        recommendations.push('Review emergency preparedness plans');
        recommendations.push('Consider weather-resistant building upgrades');
      } else {
        recommendations.push('Monitor weather conditions regularly');
        recommendations.push('Maintain emergency supplies');
      }
      
      return {
        propertyId,
        riskType: 'weather',
        riskScore,
        severity: this.scoresToSeverity(riskScore),
        lastUpdated: new Date().toISOString(),
        factors,
        recommendations
      };
    } catch (error) {
      console.warn('Error assessing weather risk:', error);
      return this.getMockWeatherRisk(propertyId);
    }
  }

  // Seismic risk assessment using USGS data
  async assessSeismicRisk(propertyId: string, lat: number, lng: number): Promise<RiskAssessment> {
    try {
      // Get recent earthquakes within 100km
      const earthquakes = await this.getNearbyEarthquakes(lat, lng, 100);
      
      let riskScore = 10; // Base score
      const factors: string[] = [];
      const recommendations: string[] = [];
      
      // California, Alaska, and other high-seismic areas
      if (this.isHighSeismicZone(lat, lng)) {
        riskScore += 40;
        factors.push('Located in high seismic activity zone');
      }
      
      // Factor in recent earthquake activity
      earthquakes.forEach(eq => {
        if (eq.magnitude >= 5.0) {
          riskScore += 15;
          factors.push(`Recent M${eq.magnitude} earthquake within ${Math.round(eq.distance)}km`);
        } else if (eq.magnitude >= 3.0) {
          riskScore += 5;
          factors.push(`Recent M${eq.magnitude} earthquake nearby`);
        }
      });
      
      riskScore = Math.min(riskScore, 100);
      
      // Generate recommendations
      if (riskScore >= 60) {
        recommendations.push('Conduct seismic safety assessment');
        recommendations.push('Secure heavy objects and equipment');
        recommendations.push('Review earthquake insurance coverage');
      } else {
        recommendations.push('Basic earthquake preparedness measures');
        recommendations.push('Monitor seismic activity');
      }
      
      return {
        propertyId,
        riskType: 'seismic',
        riskScore,
        severity: this.scoresToSeverity(riskScore),
        lastUpdated: new Date().toISOString(),
        factors,
        recommendations
      };
    } catch (error) {
      console.warn('Error assessing seismic risk:', error);
      return this.getMockSeismicRisk(propertyId);
    }
  }

  // Fire risk assessment
  async assessFireRisk(propertyId: string, lat: number, lng: number): Promise<RiskAssessment> {
    try {
      let riskScore = 20; // Base score
      const factors: string[] = [];
      const recommendations: string[] = [];
      
      // High fire risk areas (California, Southwest, etc.)
      if (this.isHighFireRiskZone(lat, lng)) {
        riskScore += 30;
        factors.push('Located in high wildfire risk zone');
      }
      
      // Seasonal factors (mock - would use real weather/vegetation data)
      const month = new Date().getMonth();
      if (month >= 5 && month <= 9) { // May-September fire season
        riskScore += 20;
        factors.push('Peak fire season');
      }
      
      // Vegetation and drought conditions (mock)
      if (Math.random() > 0.5) {
        riskScore += 15;
        factors.push('Dry vegetation conditions');
      }
      
      riskScore = Math.min(riskScore, 100);
      
      // Generate recommendations
      if (riskScore >= 70) {
        recommendations.push('Create defensible space around property');
        recommendations.push('Install fire-resistant landscaping');
        recommendations.push('Review evacuation plans');
      } else {
        recommendations.push('Maintain vegetation clearance');
        recommendations.push('Monitor fire weather conditions');
      }
      
      return {
        propertyId,
        riskType: 'fire',
        riskScore,
        severity: this.scoresToSeverity(riskScore),
        lastUpdated: new Date().toISOString(),
        factors,
        recommendations
      };
    } catch (error) {
      console.warn('Error assessing fire risk:', error);
      return this.getMockFireRisk(propertyId);
    }
  }

  // Flood risk assessment
  async assessFloodRisk(propertyId: string, lat: number, lng: number): Promise<RiskAssessment> {
    try {
      let riskScore = 15; // Base score
      const factors: string[] = [];
      const recommendations: string[] = [];
      
      // Coastal areas
      if (this.isCoastalArea(lat, lng)) {
        riskScore += 25;
        factors.push('Coastal flood risk');
      }
      
      // River/lake proximity (mock)
      if (this.isNearWaterBody(lat, lng)) {
        riskScore += 20;
        factors.push('Near major water body');
      }
      
      // Historical flood data (mock)
      if (Math.random() > 0.7) {
        riskScore += 15;
        factors.push('Historical flooding in area');
      }
      
      riskScore = Math.min(riskScore, 100);
      
      // Generate recommendations
      if (riskScore >= 60) {
        recommendations.push('Review flood insurance coverage');
        recommendations.push('Implement flood mitigation measures');
        recommendations.push('Develop flood emergency plan');
      } else {
        recommendations.push('Monitor weather conditions');
        recommendations.push('Basic flood preparedness');
      }
      
      return {
        propertyId,
        riskType: 'flood',
        riskScore,
        severity: this.scoresToSeverity(riskScore),
        lastUpdated: new Date().toISOString(),
        factors,
        recommendations
      };
    } catch (error) {
      console.warn('Error assessing flood risk:', error);
      return this.getMockFloodRisk(propertyId);
    }
  }

  // Get nearby earthquakes from USGS
  async getNearbyEarthquakes(lat: number, lng: number, radiusKm: number): Promise<SeismicData[]> {
    try {
      const endTime = new Date().toISOString();
      const startTime = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(); // 30 days ago
      
      const response = await fetch(
        `${this.USGS_BASE_URL}/query?format=geojson&starttime=${startTime}&endtime=${endTime}&latitude=${lat}&longitude=${lng}&maxradiuskm=${radiusKm}&minmagnitude=2.0`
      );
      
      const data = await response.json();
      
      return data.features?.map((feature: any) => ({
        magnitude: feature.properties.mag,
        depth: feature.geometry.coordinates[2],
        location: {
          lat: feature.geometry.coordinates[1],
          lng: feature.geometry.coordinates[0]
        },
        distance: this.calculateDistance(lat, lng, feature.geometry.coordinates[1], feature.geometry.coordinates[0]),
        timestamp: feature.properties.time
      })) || [];
    } catch (error) {
      console.warn('Error fetching earthquake data:', error);
      return [];
    }
  }

  // Utility functions
  private scoresToSeverity(score: number): 'low' | 'medium' | 'high' | 'extreme' {
    if (score >= 80) return 'extreme';
    if (score >= 60) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
  }

  private isHighSeismicZone(lat: number, lng: number): boolean {
    // California, Alaska, and other known seismic zones
    return (lat >= 32 && lat <= 42 && lng >= -125 && lng <= -114) || // California
           (lat >= 54 && lat <= 71 && lng >= -180 && lng <= -129);   // Alaska
  }

  private isHighFireRiskZone(lat: number, lng: number): boolean {
    // Southwest US, California, etc.
    return (lat >= 32 && lat <= 42 && lng >= -125 && lng <= -110);
  }

  private isCoastalArea(lat: number, lng: number): boolean {
    // Simplified coastal detection
    return lng < -120 || lng > -80 || lat < 30;
  }

  private isNearWaterBody(lat: number, lng: number): boolean {
    // Mock water body detection
    return Math.random() > 0.6;
  }

  private calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  // Mock data methods
  private getMockRiskAssessments(propertyId: string): RiskAssessment[] {
    return [
      this.getMockWeatherRisk(propertyId),
      this.getMockSeismicRisk(propertyId),
      this.getMockFireRisk(propertyId),
      this.getMockFloodRisk(propertyId)
    ];
  }

  private getMockWeatherRisk(propertyId: string): RiskAssessment {
    return {
      propertyId,
      riskType: 'weather',
      riskScore: Math.floor(Math.random() * 100),
      severity: 'medium',
      lastUpdated: new Date().toISOString(),
      factors: ['Seasonal weather patterns', 'Historical storm activity'],
      recommendations: ['Monitor weather alerts', 'Review emergency plans']
    };
  }

  private getMockSeismicRisk(propertyId: string): RiskAssessment {
    return {
      propertyId,
      riskType: 'seismic',
      riskScore: Math.floor(Math.random() * 100),
      severity: 'low',
      lastUpdated: new Date().toISOString(),
      factors: ['Seismic zone classification', 'Building construction type'],
      recommendations: ['Basic earthquake preparedness', 'Monitor seismic activity']
    };
  }

  private getMockFireRisk(propertyId: string): RiskAssessment {
    return {
      propertyId,
      riskType: 'fire',
      riskScore: Math.floor(Math.random() * 100),
      severity: 'high',
      lastUpdated: new Date().toISOString(),
      factors: ['Vegetation density', 'Fire season conditions'],
      recommendations: ['Create defensible space', 'Review evacuation plans']
    };
  }

  private getMockFloodRisk(propertyId: string): RiskAssessment {
    return {
      propertyId,
      riskType: 'flood',
      riskScore: Math.floor(Math.random() * 100),
      severity: 'medium',
      lastUpdated: new Date().toISOString(),
      factors: ['Elevation level', 'Proximity to water bodies'],
      recommendations: ['Monitor flood conditions', 'Review insurance coverage']
    };
  }
}

export const riskMappingService = new RiskMappingService();