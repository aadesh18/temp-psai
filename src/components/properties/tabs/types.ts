
import { Property, Document } from '@/types';

export interface PropertyTabsProps {
  property: Property;
}

export interface TabComponentProps {
  property: Property;
  documents?: Document[];
  onDocumentUpload?: (files: File[], metadata: any) => void;
  onSubmitToAdjuster?: (documentIds: string[], adjusterId: string) => void;
}
