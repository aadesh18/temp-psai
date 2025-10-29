import { VendorProfile, SmartRecommendation, JobRequest } from '@/types/vendor-dispatch';

export const mockVendors: VendorProfile[] = [
  {
    id: 'v1',
    name: 'Elite HVAC Solutions',
    rating: 4.8,
    specialties: ['HVAC', 'Refrigeration', 'Energy Systems'],
    location: { lat: 40.7128, lng: -74.0060, address: '123 Main St, NYC' },
    currentLocation: { lat: 40.7589, lng: -73.9851 },
    availability: 'available',
    estimatedArrival: 23,
    completionRate: 96,
    avgResponseTime: 1.2,
    costEfficiency: 87,
    qualityScore: 94,
    currentJobs: 2,
    maxCapacity: 5,
    performanceMetrics: {
      revenueThisMonth: 45000,
      jobsCompleted: 28,
      customerSatisfaction: 4.9,
      onTimePerformance: 94
    }
  },
  {
    id: 'v2',
    name: 'Rapid Response Plumbing',
    rating: 4.6,
    specialties: ['Plumbing', 'Emergency Repairs', 'Water Systems'],
    location: { lat: 40.7282, lng: -73.7949, address: '456 Oak Ave, Queens' },
    currentLocation: { lat: 40.7505, lng: -73.7851 },
    availability: 'busy',
    estimatedArrival: 45,
    completionRate: 89,
    avgResponseTime: 2.1,
    costEfficiency: 92,
    qualityScore: 88,
    currentJobs: 4,
    maxCapacity: 4,
    performanceMetrics: {
      revenueThisMonth: 52000,
      jobsCompleted: 31,
      customerSatisfaction: 4.7,
      onTimePerformance: 87
    }
  },
  {
    id: 'v3',
    name: 'ProTech Electrical',
    rating: 4.9,
    specialties: ['Electrical', 'Smart Systems', 'Safety Inspections'],
    location: { lat: 40.6892, lng: -74.0445, address: '789 Pine St, Brooklyn' },
    currentLocation: { lat: 40.6782, lng: -74.0342 },
    availability: 'available',
    estimatedArrival: 18,
    completionRate: 98,
    avgResponseTime: 0.8,
    costEfficiency: 85,
    qualityScore: 97,
    currentJobs: 1,
    maxCapacity: 3,
    performanceMetrics: {
      revenueThisMonth: 38000,
      jobsCompleted: 22,
      customerSatisfaction: 4.95,
      onTimePerformance: 96
    }
  }
];

export const mockRecommendations: SmartRecommendation[] = [
  {
    vendorId: 'v3',
    matchScore: 96,
    reasons: [
      'Highest quality score for electrical work (97/100)',
      'Fastest response time in area (0.8 hours avg)',
      'Currently has capacity (1/3 jobs)',
      'Shortest ETA (18 minutes)'
    ],
    estimatedCost: 850,
    estimatedDuration: 2.5,
    aiConfidence: 94,
    riskFactors: ['Slightly higher cost than average'],
    optimizationBenefits: [
      'Minimize tenant downtime',
      'Highest first-time fix rate',
      'Premium quality reduces callbacks'
    ]
  },
  {
    vendorId: 'v1',
    matchScore: 87,
    reasons: [
      'Specialized in HVAC systems',
      'Strong cost efficiency (87/100)',
      'Available with current capacity',
      'Excellent completion rate (96%)'
    ],
    estimatedCost: 750,
    estimatedDuration: 3.0,
    aiConfidence: 89,
    riskFactors: ['Moderate response time', 'Currently handling 2 jobs'],
    optimizationBenefits: [
      'Lower cost option',
      'HVAC specialization advantage',
      'Proven reliability'
    ]
  }
];

export const mockJobRequest: JobRequest = {
  id: 'job-001',
  type: 'Electrical Emergency - Power Outage Building 5',
  priority: 'high',
  location: '123 Business Plaza',
  requestedAt: '14 minutes ago',
  affectedUnits: 12,
  estimatedImpact: 'high'
};