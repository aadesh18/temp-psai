
import React from 'react';
import { TabComponentProps } from './types';
import { getDocumentsByPropertyId } from '@/data/mock-data';
import { Document } from '@/types';
import DocumentVault from '@/components/documents/DocumentVault';

const DocumentVaultTab: React.FC<TabComponentProps> = ({ 
  property, 
  onDocumentUpload, 
  onSubmitToAdjuster 
}) => {
  const documents = getDocumentsByPropertyId(property.id);

  // Mock document vault data - in real app this would come from API
  const vaultDocuments: Document[] = documents.map(doc => ({
    ...doc,
    category: (doc.category as Document['category']) || 'other',
    isClaimRelated: Math.random() > 0.5,
    submissionStatus: (['pending', 'submitted', 'approved', 'rejected'][Math.floor(Math.random() * 4)]) as Document['submissionStatus'],
    tags: ['damage-photos', 'receipts', 'estimates', 'reports'].slice(0, Math.floor(Math.random() * 3) + 1),
    priority: (['low', 'medium', 'high', 'urgent'][Math.floor(Math.random() * 4)]) as Document['priority'],
    version: 1
  }));

  return (
    <DocumentVault
      propertyId={property.id}
      documents={vaultDocuments}
      onUpload={onDocumentUpload || (() => {})}
      onSubmitToAdjuster={onSubmitToAdjuster || (() => {})}
    />
  );
};

export default DocumentVaultTab;
