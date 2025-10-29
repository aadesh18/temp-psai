
export type LossType = 'water' | 'fire' | 'storm' | 'theft' | 'vandalism' | 'electrical' | 'structural' | 'other';
export type LossSize = 'small' | 'large';
export type ClaimStatus = 'reported' | 'investigating' | 'approved' | 'denied' | 'closed';

export interface LossIncident {
  id: string;
  propertyId: string;
  unitNumber?: string;
  type: LossType;
  size: LossSize;
  description: string;
  reportedBy: string;
  dateOccurred: string;
  dateReported: string;
  estimatedDamage: number;
  photos: string[];
  affectedAreas: string[];
  causeDetermination?: string;
  immediateActions: string[];
  vendorsAssigned: string[];
  insuranceClaim?: InsuranceClaim;
  businessContinuity?: BusinessContinuityPlan;
  timeline: LossTimelineEvent[];
  isActive: boolean;
  resolvedDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InsuranceClaim {
  id: string;
  lossIncidentId: string;
  claimNumber: string;
  carrierId: string;
  adjusterId?: string;
  status: ClaimStatus;
  dateReported: string;
  deductible: number;
  reserveAmount?: number;
  settledAmount?: number;
  exactmateId?: string;
  documents: string[];
  notes: ClaimNote[];
  createdAt: string;
  updatedAt: string;
}

export interface ClaimNote {
  id: string;
  userId: string;
  content: string;
  isPrivate: boolean;
  createdAt: string;
}

export interface BusinessContinuityPlan {
  id: string;
  lossIncidentId: string;
  affectedOperations: string[];
  alternateArrangements: string[];
  estimatedDowntime: number;
  communicationPlan: CommunicationPlan;
  status: 'active' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface CommunicationPlan {
  residentsNotified: boolean;
  managementNotified: boolean;
  vendorsNotified: boolean;
  insuranceNotified: boolean;
  mediaResponse?: string;
  publicNotice?: string;
}

export interface LossTimelineEvent {
  id: string;
  timestamp: string;
  event: string;
  userId: string;
  category: 'discovery' | 'response' | 'mitigation' | 'restoration' | 'completion';
}
