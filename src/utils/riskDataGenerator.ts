import { PropertyRisk } from '@/pages/RiskMapping';
import { Property } from '@/hooks/useProperties';
import { PropertyRiskScore } from '@/hooks/useRiskScores';
import { convertRiskScore, getCoordinatesFromAddress, generateLocationRisks } from './riskCalculations';

export const generateRiskData = (
  properties: Property[], 
  existingRiskScores: PropertyRiskScore[]
): PropertyRisk[] => {
  return properties.map((property, index) => {
    const existingRisk = existingRiskScores.find(risk => risk.property_id === property.id);
    const coordinates = getCoordinatesFromAddress(property.address, index);
    
    if (existingRisk) {
      // Use database risk scores and convert to display format
      const overallRisk = convertRiskScore(existingRisk.risk_score);
      const locationRisks = generateLocationRisks(property.address, existingRisk.location_risk);
      
      return {
        propertyId: property.id,
        propertyName: property.name,
        address: property.address,
        coordinates,
        risks: {
          ...locationRisks,
          overall: overallRisk
        },
        activeAlerts: Math.floor(Math.random() * 3) + (overallRisk > 70 ? 2 : 0),
        lastUpdated: existingRisk.last_updated
      };
    } else {
      // Fallback for properties without database scores
      const weatherRisk = Math.floor(Math.random() * 100);
      const seismicRisk = Math.floor(Math.random() * 100);
      const fireRisk = Math.floor(Math.random() * 100);
      const floodRisk = Math.floor(Math.random() * 100);
      const overallRisk = Math.floor((weatherRisk + seismicRisk + fireRisk + floodRisk) / 4);
      
      return {
        propertyId: property.id,
        propertyName: property.name,
        address: property.address,
        coordinates,
        risks: {
          weather: weatherRisk,
          seismic: seismicRisk,
          fire: fireRisk,
          flood: floodRisk,
          overall: overallRisk
        },
        activeAlerts: Math.floor(Math.random() * 5) + (overallRisk > 70 ? 1 : 0),
        lastUpdated: new Date().toISOString()
      };
    }
  });
};