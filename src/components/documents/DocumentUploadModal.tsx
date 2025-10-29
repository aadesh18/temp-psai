
import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DocumentPriority } from '@/types';
import FileUploadArea from './FileUploadArea';
import SelectedFilesList from './SelectedFilesList';
import DocumentMetadataForm from './DocumentMetadataForm';

interface DocumentUploadModalProps {
  propertyId: string;
  onClose: () => void;
  onUpload: (files: File[], metadata: any) => void;
}

const DocumentUploadModal: React.FC<DocumentUploadModalProps> = ({
  propertyId,
  onClose,
  onUpload
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploadMetadata, setUploadMetadata] = useState({
    category: 'insurance',
    priority: 'medium' as DocumentPriority,
    tags: [] as string[],
    claimId: '',
    isClaimRelated: false
  });
  const [newTag, setNewTag] = useState('');

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      setSelectedFiles(prev => [...prev, ...files]);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const addTag = () => {
    if (newTag.trim() && !uploadMetadata.tags.includes(newTag.trim())) {
      setUploadMetadata(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const handleTagSuggestion = (tag: string) => {
    if (!uploadMetadata.tags.includes(tag)) {
      setUploadMetadata(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const handleUpload = () => {
    if (selectedFiles.length > 0) {
      onUpload(selectedFiles, uploadMetadata);
      onClose();
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload Documents</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <FileUploadArea
            dragActive={dragActive}
            onDrag={handleDrag}
            onDrop={handleDrop}
            onFileSelect={handleFileSelect}
          />

          <SelectedFilesList
            files={selectedFiles}
            onRemoveFile={removeFile}
            onTagSuggestion={handleTagSuggestion}
          />

          <DocumentMetadataForm
            metadata={uploadMetadata}
            onMetadataChange={setUploadMetadata}
            newTag={newTag}
            onNewTagChange={setNewTag}
            onAddTag={addTag}
          />

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleUpload}
              disabled={selectedFiles.length === 0}
            >
              Upload {selectedFiles.length} file{selectedFiles.length !== 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DocumentUploadModal;
