
export type DocumentSubmissionStatus = 'pending' | 'submitted' | 'approved' | 'rejected';
export type DocumentPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Document {
  id: string;
  fileName: string;
  fileType: string;
  propertyId: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
  category: 'insurance' | 'maintenance' | 'inspection' | 'plan' | 'photo' | 'other';
  isClaimRelated: boolean;
  claimId?: string;
  adjusterId?: string;
  submissionStatus: DocumentSubmissionStatus;
  submissionDate?: string;
  tags: string[];
  priority: DocumentPriority;
  ocrText?: string;
  version: number;
  parentId?: string; // for versioning
}

export interface DocumentPackage {
  id: string;
  name: string;
  type: string;
  requiredDocuments: string[];
  optionalDocuments: string[];
  description: string;
}

export interface DocumentTemplate {
  id: string;
  name: string;
  category: string;
  tags: string[];
  description: string;
}
