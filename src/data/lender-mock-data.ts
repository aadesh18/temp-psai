
import { PropertyRiskScore, LenderAssessment, RiskAlert, LenderDashboardData, RiskFactor } from '@/types/lender';

export const mockRiskFactors: RiskFactor[] = [
  {
    id: '1',
    type: 'structural',
    severity: 'medium',
    description: 'Roof age exceeds 15 years, potential for leaks during heavy rain',
    impact: -25,
    remediation: 'Schedule roof inspection and preventive maintenance',
    estimatedCost: 15000
  },
  {
    id: '2',
    type: 'maintenance',
    severity: 'high',
    description: 'HVAC system maintenance overdue by 90 days',
    impact: -35,
    remediation: 'Immediate HVAC service and maintenance plan implementation',
    estimatedCost: 5000
  },
  {
    id: '3',
    type: 'compliance',
    severity: 'low',
    description: 'Fire safety inspection due within 30 days',
    impact: -10,
    remediation: 'Schedule fire safety inspection',
    estimatedCost: 500
  }
];

export const mockPropertyRiskScores: PropertyRiskScore[] = [
  {
    propertyId: '1',
    riskScore: 725,
    scoreBreakdown: {
      structuralRisk: 85,
      maintenanceRisk: 78,
      complianceRisk: 92,
      locationRisk: 88,
      marketRisk: 82
    },
    confidenceLevel: 94,
    lastUpdated: '2024-01-15T10:30:00Z',
    historicalScores: [
      { score: 720, date: '2024-01-01T00:00:00Z' },
      { score: 718, date: '2024-01-05T00:00:00Z' },
      { score: 722, date: '2024-01-10T00:00:00Z' },
      { score: 725, date: '2024-01-15T00:00:00Z' }
    ],
    riskFactors: mockRiskFactors,
    recommendations: [
      'Schedule preventive roof maintenance',
      'Implement proactive HVAC maintenance program',
      'Complete fire safety inspection'
    ]
  },
  {
    propertyId: '2',
    riskScore: 650,
    scoreBreakdown: {
      structuralRisk: 65,
      maintenanceRisk: 70,
      complianceRisk: 85,
      locationRisk: 75,
      marketRisk: 68
    },
    confidenceLevel: 87,
    lastUpdated: '2024-01-15T10:30:00Z',
    historicalScores: [
      { score: 680, date: '2024-01-01T00:00:00Z', triggerEvent: 'Maintenance Issue' },
      { score: 665, date: '2024-01-05T00:00:00Z' },
      { score: 655, date: '2024-01-10T00:00:00Z' },
      { score: 650, date: '2024-01-15T00:00:00Z' }
    ],
    riskFactors: mockRiskFactors,
    recommendations: [
      'Address structural concerns immediately',
      'Increase maintenance frequency',
      'Consider capital improvements'
    ]
  }
];

export const mockRiskAlerts: RiskAlert[] = [
  {
    id: '1',
    propertyId: '2',
    propertyName: 'Sunset Plaza',
    alertType: 'score_drop',
    severity: 'high',
    message: 'Risk score dropped by 30 points in the last 2 weeks',
    impact: 'Potential LTV adjustment required - recommend immediate property inspection',
    createdAt: '2024-01-15T08:00:00Z',
    acknowledged: false
  },
  {
    id: '2',
    propertyId: '1',
    propertyName: 'Downtown Corporate Center',
    alertType: 'maintenance_overdue',
    severity: 'medium',
    message: '3 maintenance items past due',
    impact: 'Minor risk increase - schedule maintenance within 30 days',
    createdAt: '2024-01-14T14:30:00Z',
    acknowledged: true
  },
  {
    id: '3',
    propertyId: '3',
    propertyName: 'Riverside Apartments',
    alertType: 'compliance_violation',
    severity: 'critical',
    message: 'Fire safety inspection expired',
    impact: 'Immediate attention required - potential regulatory action',
    createdAt: '2024-01-13T09:15:00Z',
    acknowledged: false
  }
];

export const mockLenderDashboardData: LenderDashboardData = {
  totalProperties: 12,
  averageRiskScore: 687,
  highRiskProperties: 3,
  recentAlerts: mockRiskAlerts,
  portfolioTrend: 'stable',
  complianceStatus: {
    compliant: 8,
    atRisk: 3,
    nonCompliant: 1
  }
};

export const mockLenderAssessments: LenderAssessment[] = [
  {
    id: '1',
    lenderId: 'lender_001',
    propertyId: '1',
    loanAmount: 2500000,
    assessmentType: 'monitoring',
    requestedDate: '2024-01-10T00:00:00Z',
    completedDate: '2024-01-15T00:00:00Z',
    riskScore: 725,
    riskSummary: mockPropertyRiskScores[0],
    complianceFlags: [],
    recommendedLTV: 75,
    monitoringFrequency: 'monthly',
    status: 'completed'
  },
  {
    id: '2',
    lenderId: 'lender_001',
    propertyId: '2',
    loanAmount: 1800000,
    assessmentType: 'underwriting',
    requestedDate: '2024-01-12T00:00:00Z',
    completedDate: '2024-01-15T00:00:00Z',
    riskScore: 650,
    riskSummary: mockPropertyRiskScores[1],
    complianceFlags: [
      {
        id: '1',
        type: 'structural',
        severity: 'medium',
        description: 'Foundation settlement detected',
        dateIdentified: '2024-01-15T00:00:00Z',
        resolved: false
      }
    ],
    recommendedLTV: 65,
    monitoringFrequency: 'weekly',
    status: 'completed'
  }
];
