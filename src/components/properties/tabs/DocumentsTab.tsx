
import React, { useState } from 'react';
import { TabComponentProps } from './types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getDocumentsByPropertyId } from '@/data/mock-data';
import DocumentUploadModal from '@/components/documents/DocumentUploadModal';

const DocumentsTab: React.FC<TabComponentProps> = ({ property, onDocumentUpload }) => {
  const documents = getDocumentsByPropertyId(property.id);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleDocumentUpload = (files: File[], metadata: any) => {
    console.log('Uploading documents:', files, metadata);
    if (onDocumentUpload) {
      onDocumentUpload(files, metadata);
    }
    // In real app, this would upload to server/cloud storage
    setShowUploadModal(false);
  };

  const handleViewDocument = (documentId: string) => {
    // In a real app, this would open the document in a viewer or new tab
    console.log('Viewing document:', documentId);
    // Create a mock document URL for demonstration
    const mockDocumentUrl = `data:text/plain;charset=utf-8,Mock Document Content for ID: ${documentId}`;
    window.open(mockDocumentUrl, '_blank');
  };

  const handleDownloadDocument = (documentId: string, fileName: string) => {
    // In a real app, this would download the actual document
    console.log('Downloading document:', documentId, fileName);
    // Simulate download
    const link = document.createElement('a');
    link.href = `data:text/plain;charset=utf-8,Mock Document Content for ${fileName}`; // Mock content
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="bg-black border border-gray-700 rounded-lg">
        <div className="p-4 flex justify-between items-center border-b border-gray-700">
          <h3 className="font-medium text-white">Documents</h3>
          <Button 
            size="sm" 
            className="bg-blue-600 hover:bg-blue-700"
            onClick={() => setShowUploadModal(true)}
          >
            Upload Document
          </Button>
        </div>
        
        {documents.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-300 mb-4">No documents found</p>
            <Button 
              variant="outline" 
              className="border-gray-600 text-white hover:bg-gray-800"
              onClick={() => setShowUploadModal(true)}
            >
              Upload First Document
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-gray-700">
            {documents.map(doc => (
              <div key={doc.id} className="p-4 hover:bg-gray-800 cursor-pointer transition-colors">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-white">{doc.fileName}</h4>
                  <Badge variant="outline" className="uppercase border-gray-600 text-gray-300">
                    {doc.fileType}
                  </Badge>
                </div>
                <p className="text-sm text-gray-400 mt-1">
                  Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                </p>
                <div className="flex space-x-2 mt-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-600 text-white hover:bg-gray-800"
                    onClick={() => handleViewDocument(doc.id)}
                  >
                    View
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-600 text-white hover:bg-gray-800"
                    onClick={() => handleDownloadDocument(doc.id, doc.fileName)}
                  >
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showUploadModal && (
        <DocumentUploadModal
          propertyId={property.id}
          onClose={() => setShowUploadModal(false)}
          onUpload={handleDocumentUpload}
        />
      )}
    </>
  );
};

export default DocumentsTab;
