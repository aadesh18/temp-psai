
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, 
  Image, 
  Receipt, 
  ClipboardList,
  Wrench,
  Droplets,
  Flame,
  Cloud,
  Package
} from 'lucide-react';
import { LossType, DocumentPackage } from '@/types';

interface ClaimDocumentPackageProps {
  propertyId: string;
  onClose: () => void;
  onCreatePackage: (packageData: DocumentPackage) => void;
}

const ClaimDocumentPackage: React.FC<ClaimDocumentPackageProps> = ({
  propertyId,
  onClose,
  onCreatePackage
}) => {
  const [selectedPackageType, setSelectedPackageType] = useState<LossType | ''>('');

  const documentPackages: Record<LossType, DocumentPackage> = {
    fire: {
      id: 'fire-package',
      name: 'Fire Damage Package',
      type: 'fire',
      requiredDocuments: [
        'Fire department report',
        'Damage assessment photos',
        'Property inventory list',
        'Repair estimates',
        'Temporary housing receipts'
      ],
      optionalDocuments: [
        'Security footage',
        'Witness statements',
        'Previous inspection reports',
        'Smoke damage documentation'
      ],
      description: 'Complete documentation package for fire damage claims'
    },
    water: {
      id: 'water-package',
      name: 'Water Damage Package',
      type: 'water',
      requiredDocuments: [
        'Water damage photos',
        'Plumber inspection report',
        'Moisture readings',
        'Drying log documentation',
        'Mitigation company invoice'
      ],
      optionalDocuments: [
        'Water source identification',
        'Mold inspection report',
        'Content inventory',
        'Previous maintenance records'
      ],
      description: 'Comprehensive package for water damage and restoration claims'
    },
    storm: {
      id: 'storm-package',
      name: 'Storm Damage Package',
      type: 'storm',
      requiredDocuments: [
        'Weather report',
        'Roof inspection photos',
        'Exterior damage documentation',
        'Emergency repairs receipts',
        'Contractor estimates'
      ],
      optionalDocuments: [
        'Satellite imagery',
        'Interior damage photos',
        'Temporary protection costs',
        'Previous roof documentation'
      ],
      description: 'Storm and weather-related damage documentation'
    },
    theft: {
      id: 'theft-package',
      name: 'Theft/Vandalism Package',
      type: 'theft',
      requiredDocuments: [
        'Police report',
        'Stolen items inventory',
        'Security footage',
        'Repair estimates',
        'Replacement cost documentation'
      ],
      optionalDocuments: [
        'Witness statements',
        'Security system logs',
        'Previous crime reports',
        'Recovery documentation'
      ],
      description: 'Documentation for theft and vandalism claims'
    },
    vandalism: {
      id: 'vandalism-package',
      name: 'Vandalism Package',
      type: 'vandalism',
      requiredDocuments: [
        'Police report',
        'Damage photos',
        'Repair estimates',
        'Security footage',
        'Cleanup costs'
      ],
      optionalDocuments: [
        'Witness statements',
        'Previous incidents',
        'Security improvements',
        'Tenant notifications'
      ],
      description: 'Comprehensive vandalism damage documentation'
    },
    electrical: {
      id: 'electrical-package',
      name: 'Electrical Damage Package',
      type: 'electrical',
      requiredDocuments: [
        'Electrical inspection report',
        'Damaged equipment photos',
        'Power surge documentation',
        'Electrician estimates',
        'Utility company report'
      ],
      optionalDocuments: [
        'Equipment serial numbers',
        'Purchase receipts',
        'Warranty information',
        'Previous electrical work'
      ],
      description: 'Electrical system and equipment damage documentation'
    },
    structural: {
      id: 'structural-package',
      name: 'Structural Damage Package',
      type: 'structural',
      requiredDocuments: [
        'Structural engineer report',
        'Foundation damage photos',
        'Building permits',
        'Contractor estimates',
        'Safety inspection report'
      ],
      optionalDocuments: [
        'Soil analysis',
        'Previous foundation work',
        'Property survey',
        'Architectural drawings'
      ],
      description: 'Structural integrity and foundation damage documentation'
    },
    other: {
      id: 'other-package',
      name: 'General Loss Package',
      type: 'other',
      requiredDocuments: [
        'Incident report',
        'Damage photos',
        'Repair estimates',
        'Expert assessment',
        'Cost documentation'
      ],
      optionalDocuments: [
        'Witness statements',
        'Additional evidence',
        'Maintenance records',
        'Previous claims'
      ],
      description: 'General package for miscellaneous loss types'
    }
  };

  const getPackageIcon = (type: LossType) => {
    switch (type) {
      case 'fire': return <Flame className="h-6 w-6 text-red-500" />;
      case 'water': return <Droplets className="h-6 w-6 text-blue-500" />;
      case 'storm': return <Cloud className="h-6 w-6 text-gray-500" />;
      case 'theft': return <Package className="h-6 w-6 text-purple-500" />;
      case 'vandalism': return <Package className="h-6 w-6 text-orange-500" />;
      case 'electrical': return <Wrench className="h-6 w-6 text-yellow-500" />;
      case 'structural': return <ClipboardList className="h-6 w-6 text-green-500" />;
      default: return <FileText className="h-6 w-6 text-gray-500" />;
    }
  };

  const handleCreatePackage = () => {
    if (selectedPackageType) {
      const packageData = documentPackages[selectedPackageType];
      onCreatePackage(packageData);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Document Package</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <p className="text-muted-foreground mb-4">
              Select a pre-configured document package for your claim type. This will help ensure 
              you collect all necessary documentation for a smooth claims process.
            </p>
          </div>

          {/* Package Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(documentPackages).map(([type, pkg]) => (
              <Card 
                key={type}
                className={`cursor-pointer transition-all ${
                  selectedPackageType === type 
                    ? 'ring-2 ring-primary bg-primary/5' 
                    : 'hover:bg-muted/50'
                }`}
                onClick={() => setSelectedPackageType(type as LossType)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    {getPackageIcon(type as LossType)}
                    <div>
                      <CardTitle className="text-lg">{pkg.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{pkg.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Required Documents ({pkg.requiredDocuments.length})
                      </h4>
                      <div className="space-y-1">
                        {pkg.requiredDocuments.slice(0, 3).map((doc, index) => (
                          <div key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                            <div className="h-1.5 w-1.5 bg-red-500 rounded-full" />
                            {doc}
                          </div>
                        ))}
                        {pkg.requiredDocuments.length > 3 && (
                          <div className="text-xs text-muted-foreground">
                            +{pkg.requiredDocuments.length - 3} more...
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                        <Image className="h-4 w-4" />
                        Optional Documents ({pkg.optionalDocuments.length})
                      </h4>
                      <div className="space-y-1">
                        {pkg.optionalDocuments.slice(0, 2).map((doc, index) => (
                          <div key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                            <div className="h-1.5 w-1.5 bg-gray-400 rounded-full" />
                            {doc}
                          </div>
                        ))}
                        {pkg.optionalDocuments.length > 2 && (
                          <div className="text-xs text-muted-foreground">
                            +{pkg.optionalDocuments.length - 2} more...
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Package Details */}
          {selectedPackageType && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  {getPackageIcon(selectedPackageType)}
                  {documentPackages[selectedPackageType].name} - Complete Checklist
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3 text-red-600 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Required Documents
                    </h4>
                    <div className="space-y-2">
                      {documentPackages[selectedPackageType].requiredDocuments.map((doc, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-red-50 rounded">
                          <div className="h-2 w-2 bg-red-500 rounded-full" />
                          <span className="text-sm">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3 text-gray-600 flex items-center gap-2">
                      <Image className="h-4 w-4" />
                      Optional Documents
                    </h4>
                    <div className="space-y-2">
                      {documentPackages[selectedPackageType].optionalDocuments.map((doc, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                          <div className="h-2 w-2 bg-gray-400 rounded-full" />
                          <span className="text-sm">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreatePackage}
              disabled={!selectedPackageType}
            >
              Create Package Checklist
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ClaimDocumentPackage;
