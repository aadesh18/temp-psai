
export type PropertyType = 'residential' | 'commercial' | 'industrial' | 'mixed';
export type PropertyStatus = 'ready' | 'warning' | 'danger';

export interface Property {
  id: string;
  name: string;
  address: string;
  units: number;
  type: PropertyType;
  status: PropertyStatus;
  assignedUsers: string[];
  insuranceInfo: InsuranceInfo;
  createdAt: string;
  updatedAt: string;
}

export interface InsuranceInfo {
  carrierName: string;
  policyNumber: string;
  agentName: string;
  agentPhone: string;
  deductible: number;
  coverageLimit: number;
  expirationDate: string;
}
