
export type VendorCategory = 'restoration' | 'hvac' | 'fire' | 'plumbing' | 'electrical' | 'security' | 'landscaping' | 'cleaning' | 'pest_control' | 'general_maintenance' | 'fire_watch' | 'tree_service' | 'other';

export interface InSITE22Score {
  overallScore: number;
  trend: 'improving' | 'declining' | 'stable';
  lastUpdated: string;
}

export interface Vendor {
  id: string;
  company: string;
  category: VendorCategory;
  contact: Contact;
  isPriority: boolean;
  escalationOrder: number;
  propertyIds: string[];
  performance: VendorPerformance;
  inSITE22?: InSITE22Score;
  certifications: string[];
  insuranceVerified: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface VendorPerformance {
  overallScore: number; // 0-100 scale
  responseTime: PerformanceMetric;
  workQuality: PerformanceMetric;
  customerService: PerformanceMetric;
  communication: PerformanceMetric;
  costEfficiency: PerformanceMetric;
  compliance: PerformanceMetric;
  safetyRecord: PerformanceMetric;
  equipmentManagement: PerformanceMetric;
  followUpService: PerformanceMetric;
  problemResolution: PerformanceMetric;
  timeliness: PerformanceMetric;
  professionalism: PerformanceMetric;
  technicalSkills: PerformanceMetric;
  availability: PerformanceMetric;
  emergencyResponse: PerformanceMetric;
  documentationQuality: PerformanceMetric;
  cleanliness: PerformanceMetric;
  residentSatisfaction: PerformanceMetric;
  managementSatisfaction: PerformanceMetric;
  repeatIssues: PerformanceMetric;
  warranty: PerformanceMetric;
  innovation: PerformanceMetric;
  totalJobs: number;
  lastUpdated: string;
}

export interface PerformanceMetric {
  score: number; // 0-100 scale
  trend: 'improving' | 'declining' | 'stable';
  reviews: number;
  lastUpdated: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: string;
}

export interface VendorReview {
  id: string;
  vendorId: string;
  reviewerId: string;
  maintenanceRequestId?: string;
  lossIncidentId?: string;
  performanceScores: Record<string, number>; // 0-100 scale
  overallScore: number; // 0-100 scale
  comments: string;
  isVisible: boolean;
  createdAt: string;
}
