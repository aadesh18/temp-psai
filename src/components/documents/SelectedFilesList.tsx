
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X, FileText, Image } from 'lucide-react';

interface SelectedFilesListProps {
  files: File[];
  onRemoveFile: (index: number) => void;
  onTagSuggestion: (tag: string) => void;
}

const SelectedFilesList: React.FC<SelectedFilesListProps> = ({
  files,
  onRemoveFile,
  onTagSuggestion
}) => {
  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <Image className="h-4 w-4" />;
    return <FileText className="h-4 w-4" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const suggestTags = (filename: string) => {
    const suggestions = [];
    const name = filename.toLowerCase();
    
    if (name.includes('damage')) suggestions.push('damage-photos');
    if (name.includes('receipt')) suggestions.push('receipts');
    if (name.includes('estimate')) suggestions.push('estimates');
    if (name.includes('invoice')) suggestions.push('invoices');
    if (name.includes('report')) suggestions.push('reports');
    if (name.includes('before')) suggestions.push('before-photos');
    if (name.includes('after')) suggestions.push('after-photos');
    
    return suggestions;
  };

  if (files.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Selected Files ({files.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {files.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-2 border rounded">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {getFileIcon(file)}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(file.size)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {suggestTags(file.name).map(tag => (
                  <Button
                    key={tag}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => onTagSuggestion(tag)}
                  >
                    + {tag}
                  </Button>
                ))}
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveFile(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SelectedFilesList;
