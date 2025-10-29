
export interface PropertyRiskScore {
  propertyId: string;
  riskScore: number; // 300-850 scale (Property Risk Score)
  scoreBreakdown: {
    structuralRisk: number;
    maintenanceRisk: number;
    complianceRisk: number;
    locationRisk: number;
    marketRisk: number;
  };
  confidenceLevel: number; // 0-100%
  lastUpdated: string;
  historicalScores: ScoreHistory[];
  riskFactors: RiskFactor[];
  recommendations: string[];
}

export interface ScoreHistory {
  score: number;
  date: string;
  triggerEvent?: string;
}

export interface RiskFactor {
  id: string;
  type: 'structural' | 'maintenance' | 'compliance' | 'location' | 'market';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  impact: number; // -100 to +100 points
  remediation?: string;
  estimatedCost?: number;
}

export interface LenderAssessment {
  id: string;
  lenderId: string;
  propertyId: string;
  loanAmount: number;
  assessmentType: 'underwriting' | 'monitoring' | 'renewal';
  requestedDate: string;
  completedDate?: string;
  riskScore: number;
  riskSummary: PropertyRiskScore;
  complianceFlags: ComplianceFlag[];
  recommendedLTV: number;
  monitoringFrequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  status: 'pending' | 'completed' | 'expired';
}

export interface ComplianceFlag {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  dateIdentified: string;
  resolved: boolean;
  resolutionDate?: string;
}

export interface LenderDashboardData {
  totalProperties: number;
  averageRiskScore: number;
  highRiskProperties: number;
  recentAlerts: RiskAlert[];
  portfolioTrend: 'improving' | 'stable' | 'declining';
  complianceStatus: {
    compliant: number;
    atRisk: number;
    nonCompliant: number;
  };
}

export interface RiskAlert {
  id: string;
  propertyId: string;
  propertyName: string;
  alertType: 'score_drop' | 'maintenance_overdue' | 'compliance_violation' | 'insurance_claim';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  impact: string;
  createdAt: string;
  acknowledged: boolean;
}
