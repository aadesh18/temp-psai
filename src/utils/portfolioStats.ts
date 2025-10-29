import { PropertyRisk } from '@/pages/RiskMapping';

export interface PortfolioStats {
  totalProperties: number;
  propertiesAtRisk: number;
  activeAlerts: number;
  avgRiskScore: number;
}

export const calculatePortfolioStats = (propertyRisks: PropertyRisk[]): PortfolioStats => {
  if (propertyRisks.length === 0) {
    return {
      totalProperties: 0,
      propertiesAtRisk: 0,
      activeAlerts: 0,
      avgRiskScore: 0
    };
  }

  return {
    totalProperties: propertyRisks.length,
    propertiesAtRisk: propertyRisks.filter(p => p.risks.overall > 70).length,
    activeAlerts: propertyRisks.reduce((sum, p) => sum + p.activeAlerts, 0),
    avgRiskScore: Math.round(
      propertyRisks.reduce((sum, p) => sum + p.risks.overall, 0) / propertyRisks.length
    )
  };
};