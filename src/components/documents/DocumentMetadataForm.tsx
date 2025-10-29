
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { DocumentPriority } from '@/types';
import SuggestedTags from './SuggestedTags';

interface DocumentMetadata {
  category: string;
  priority: DocumentPriority;
  tags: string[];
  claimId: string;
  isClaimRelated: boolean;
}

interface DocumentMetadataFormProps {
  metadata: DocumentMetadata;
  onMetadataChange: (metadata: DocumentMetadata) => void;
  newTag: string;
  onNewTagChange: (tag: string) => void;
  onAddTag: () => void;
}

const DocumentMetadataForm: React.FC<DocumentMetadataFormProps> = ({
  metadata,
  onMetadataChange,
  newTag,
  onNewTagChange,
  onAddTag
}) => {
  const handleTagSelect = (tag: string) => {
    if (!metadata.tags.includes(tag)) {
      onMetadataChange({
        ...metadata,
        tags: [...metadata.tags, tag]
      });
    }
  };

  const handleTagRemove = (tag: string) => {
    onMetadataChange({
      ...metadata,
      tags: metadata.tags.filter(t => t !== tag)
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Document Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="category">Category</Label>
            <Select
              value={metadata.category}
              onValueChange={(value) => onMetadataChange({ ...metadata, category: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="photo">Photos</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="inspection">Inspection</SelectItem>
                <SelectItem value="plan">Plans</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={metadata.priority}
              onValueChange={(value) => onMetadataChange({ 
                ...metadata, 
                priority: value as DocumentPriority 
              })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="tags">Tags</Label>
          
          <SuggestedTags
            selectedTags={metadata.tags}
            onTagSelect={handleTagSelect}
            onTagRemove={handleTagRemove}
          />
          
          <div className="flex gap-2 mt-3">
            <Input
              value={newTag}
              onChange={(e) => onNewTagChange(e.target.value)}
              placeholder="Add custom tag..."
              onKeyPress={(e) => e.key === 'Enter' && onAddTag()}
            />
            <Button onClick={onAddTag} size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="claimRelated"
            checked={metadata.isClaimRelated}
            onChange={(e) => onMetadataChange({ 
              ...metadata, 
              isClaimRelated: e.target.checked 
            })}
          />
          <Label htmlFor="claimRelated">Related to insurance claim</Label>
        </div>

        {metadata.isClaimRelated && (
          <div>
            <Label htmlFor="claimId">Claim ID</Label>
            <Input
              value={metadata.claimId}
              onChange={(e) => onMetadataChange({ 
                ...metadata, 
                claimId: e.target.value 
              })}
              placeholder="Enter claim ID..."
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DocumentMetadataForm;
