
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';

interface SuggestedTagsProps {
  selectedTags: string[];
  onTagSelect: (tag: string) => void;
  onTagRemove: (tag: string) => void;
}

const SUGGESTED_TAGS = [
  // Insurance & Claims
  'damage-photos',
  'before-photos',
  'after-photos',
  'insurance-forms',
  'adjuster-reports',
  'claim-documents',
  'estimates',
  'receipts',
  'invoices',
  
  // Maintenance & Repairs
  'maintenance-records',
  'repair-invoices',
  'work-orders',
  'inspection-reports',
  'warranty-documents',
  'equipment-manuals',
  
  // Property Documentation
  'floor-plans',
  'property-photos',
  'certificates',
  'permits',
  'compliance-docs',
  'safety-reports',
  
  // Vendor & Contractor
  'vendor-contracts',
  'contractor-bids',
  'vendor-certificates',
  'background-checks',
  
  // Emergency & Incidents
  'incident-reports',
  'emergency-photos',
  'fire-reports',
  'water-damage',
  'storm-damage',
  'security-footage',
  
  // Legal & Administrative
  'legal-documents',
  'contracts',
  'lease-agreements',
  'correspondence',
  'notifications',
  'official-letters'
];

const SuggestedTags: React.FC<SuggestedTagsProps> = ({
  selectedTags,
  onTagSelect,
  onTagRemove
}) => {
  const availableTags = SUGGESTED_TAGS.filter(tag => !selectedTags.includes(tag));

  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-medium mb-2">Suggested Tags</h4>
        <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto">
          {availableTags.slice(0, 20).map(tag => (
            <Button
              key={tag}
              variant="outline"
              size="sm"
              className="text-xs h-6 px-2"
              onClick={() => onTagSelect(tag)}
            >
              <Plus className="h-3 w-3 mr-1" />
              {tag}
            </Button>
          ))}
        </div>
      </div>
      
      {selectedTags.length > 0 && (
        <div>
          <h4 className="text-sm font-medium mb-2">Selected Tags</h4>
          <div className="flex flex-wrap gap-1">
            {selectedTags.map(tag => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => onTagRemove(tag)}
              >
                {tag} ×
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SuggestedTags;
