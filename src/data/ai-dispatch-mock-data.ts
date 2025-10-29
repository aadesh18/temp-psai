import { PredictiveRecommendation } from '@/types/ai-dispatch';

export const mockRecommendations: PredictiveRecommendation[] = [
  {
    id: '1',
    vendorId: 'v1',
    vendorName: 'AquaFix Pro Solutions',
    confidence: 96.2,
    estimatedArrival: '12 mins',
    costOptimization: 23.5,
    preventionPotential: 87,
    reasons: [
      'Highest inSITE22™ score in plumbing (94.3)',
      'Previous success with similar emergencies',
      'Optimal location and availability',
      'Advanced leak detection equipment'
    ]
  },
  {
    id: '2',
    vendorId: 'v2',
    vendorName: 'Elite HVAC Services',
    confidence: 91.8,
    estimatedArrival: '18 mins',
    costOptimization: 18.2,
    preventionPotential: 92,
    reasons: [
      'Specialized in preventive maintenance',
      'Strong track record with this property',
      'Real-time diagnostic capabilities',
      'Cost-effective solutions'
    ]
  },
  {
    id: '3',
    vendorId: 'v3',
    vendorName: 'Guardian Electrical Corp',
    confidence: 88.4,
    estimatedArrival: '25 mins',
    costOptimization: 31.7,
    preventionPotential: 78,
    reasons: [
      'Advanced electrical diagnostics',
      'Safety compliance excellence',
      'Emergency response certified',
      'IoT integration specialist'
    ]
  }
];