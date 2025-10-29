import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import DocumentVault from '@/components/documents/DocumentVault';
import { getPropertyById, getDocumentsByPropertyId } from '@/data/mock-data';
import { Document } from '@/types';

const DocumentVaultPage: React.FC = () => {
  const { propertyId } = useParams<{ propertyId: string }>();
  const navigate = useNavigate();
  
  const property = getPropertyById(propertyId || '');
  const documents = getDocumentsByPropertyId(propertyId || '');
  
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

  const handleDocumentUpload = (files: File[], metadata: any) => {
    console.log('Uploading documents:', files, metadata);
    // In real app, this would upload to server/cloud storage
  };

  const handleSubmitToAdjuster = (documentIds: string[], adjusterId: string) => {
    console.log('Submitting documents to adjuster:', documentIds, adjusterId);
    // In real app, this would submit to adjuster portal
  };
  
  if (!property) {
    return (
      <div className="space-y-6">
        <Button 
          variant="ghost" 
          className="flex items-center gap-2" 
          onClick={() => navigate('/properties')}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Properties</span>
        </Button>
        
        <div className="bg-white rounded-lg border p-8 text-center">
          <h2 className="text-xl font-medium mb-2">Property Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The property you're looking for doesn't exist or you don't have permission to view it.
          </p>
          <Button onClick={() => navigate('/properties')}>
            View All Properties
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6 w-full max-w-full overflow-x-hidden">
      <div className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          className="flex items-center gap-2" 
          onClick={() => navigate(`/properties/${propertyId}`)}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to {property.name}</span>
        </Button>
      </div>
      
      <DocumentVault
        propertyId={property.id}
        documents={vaultDocuments}
        onUpload={handleDocumentUpload}
        onSubmitToAdjuster={handleSubmitToAdjuster}
      />
    </div>
  );
};

export default DocumentVaultPage;
