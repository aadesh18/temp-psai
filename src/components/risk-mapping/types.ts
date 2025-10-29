import React from 'react';

export interface RiskLayer {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  color: string;
  enabled: boolean;
  severity: 'low' | 'medium' | 'high' | 'extreme';
}

export interface PropertyRisk {
  propertyId: string;
  propertyName: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  risks: {
    weather: number;
    seismic: number;
    fire: number;
    flood: number;
    overall: number;
  };
  activeAlerts: number;
  lastUpdated: string;
}

export interface PortfolioStats {
  totalProperties: number;
  propertiesAtRisk: number;
  activeAlerts: number;
  avgRiskScore: number;
}