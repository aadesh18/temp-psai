
import React from 'react';
import { Button } from '@/components/ui/button';
import { Upload, File, Camera } from 'lucide-react';

interface FileUploadAreaProps {
  dragActive: boolean;
  onDrag: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FileUploadArea: React.FC<FileUploadAreaProps> = ({
  dragActive,
  onDrag,
  onDrop,
  onFileSelect
}) => {
  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
        dragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
      }`}
      onDragEnter={onDrag}
      onDragLeave={onDrag}
      onDragOver={onDrag}
      onDrop={onDrop}
    >
      <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
      <p className="text-lg font-medium mb-2">Drop files here or click to upload</p>
      <p className="text-sm text-muted-foreground mb-4">
        Support for PDFs, images, and documents up to 10MB each
      </p>
      
      <div className="flex gap-2 justify-center">
        <Button variant="outline" asChild>
          <label className="cursor-pointer">
            <File className="h-4 w-4 mr-2" />
            Choose Files
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xlsx,.xls"
              onChange={onFileSelect}
              className="hidden"
            />
          </label>
        </Button>
        
        <Button variant="outline" asChild>
          <label className="cursor-pointer">
            <Camera className="h-4 w-4 mr-2" />
            Take Photo
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={onFileSelect}
              className="hidden"
            />
          </label>
        </Button>
      </div>
    </div>
  );
};

export default FileUploadArea;
