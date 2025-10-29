import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Camera, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  FileImage,
  Shield,
  Scale
} from 'lucide-react';
import { JobPhoto } from '@/types/photo';

interface PhotoRequirement {
  category: JobPhoto['category'];
  name: string;
  description: string;
  minPhotos: number;
  isRequired: boolean;
  legalImportance: 'high' | 'medium' | 'low';
  insuranceRelevant: boolean;
}

interface PhotoRequirementsValidatorProps {
  photos: JobPhoto[];
  jobType: string;
  onCaptureRequired: (category: JobPhoto['category']) => void;
}

const PhotoRequirementsValidator: React.FC<PhotoRequirementsValidatorProps> = ({
  photos,
  jobType,
  onCaptureRequired
}) => {
  // Define requirements based on job type
  const getRequirements = (type: string): PhotoRequirement[] => {
    const baseRequirements: PhotoRequirement[] = [
      {
        category: 'before',
        name: 'Before Work Photos',
        description: 'Damage/issue documentation before repairs begin',
        minPhotos: 2,
        isRequired: true,
        legalImportance: 'high',
        insuranceRelevant: true
      },
      {
        category: 'during',
        name: 'Work in Progress',
        description: 'Photos showing repair process and materials used',
        minPhotos: 3,
        isRequired: true,
        legalImportance: 'medium',
        insuranceRelevant: true
      },
      {
        category: 'after',
        name: 'Completed Work Photos',
        description: 'Final results and restored areas',
        minPhotos: 2,
        isRequired: true,
        legalImportance: 'high',
        insuranceRelevant: true
      },
      {
        category: 'safety',
        name: 'Safety Documentation',
        description: 'Safety equipment, hazards, and precautions taken',
        minPhotos: 1,
        isRequired: true,
        legalImportance: 'high',
        insuranceRelevant: false
      },
      {
        category: 'quality',
        name: 'Quality Control',
        description: 'Testing, measurements, and quality verification',
        minPhotos: 1,
        isRequired: false,
        legalImportance: 'medium',
        insuranceRelevant: true
      },
      {
        category: 'documentation',
        name: 'Supporting Documents',
        description: 'Permits, receipts, measurements, and reference materials',
        minPhotos: 1,
        isRequired: false,
        legalImportance: 'medium',
        insuranceRelevant: true
      }
    ];

    // Add job-specific requirements
    if (type.includes('plumbing') || type.includes('water')) {
      baseRequirements.push({
        category: 'cleanup',
        name: 'Water Damage Prevention',
        description: 'Areas cleaned and dried to prevent mold/water damage',
        minPhotos: 2,
        isRequired: true,
        legalImportance: 'high',
        insuranceRelevant: true
      });
    }

    return baseRequirements;
  };

  const requirements = getRequirements(jobType);
  
  const getPhotosForCategory = (category: JobPhoto['category']) => {
    return photos.filter(photo => photo.category === category);
  };

  const getRequirementStatus = (requirement: PhotoRequirement) => {
    const categoryPhotos = getPhotosForCategory(requirement.category);
    const count = categoryPhotos.length;
    
    if (count >= requirement.minPhotos) {
      return { status: 'complete', color: 'text-green-600', bgColor: 'bg-green-100' };
    } else if (count > 0) {
      return { status: 'partial', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    } else if (requirement.isRequired) {
      return { status: 'missing', color: 'text-red-600', bgColor: 'bg-red-100' };
    } else {
      return { status: 'optional', color: 'text-gray-600', bgColor: 'bg-gray-100' };
    }
  };

  const getOverallProgress = () => {
    const requiredReqs = requirements.filter(req => req.isRequired);
    const completedReqs = requiredReqs.filter(req => {
      const photos = getPhotosForCategory(req.category);
      return photos.length >= req.minPhotos;
    });
    
    return requiredReqs.length > 0 ? (completedReqs.length / requiredReqs.length) * 100 : 100;
  };

  const getMissingRequiredPhotos = () => {
    return requirements.filter(req => {
      if (!req.isRequired) return false;
      const photos = getPhotosForCategory(req.category);
      return photos.length < req.minPhotos;
    });
  };

  const getInsuranceRelevantCount = () => {
    return requirements.filter(req => req.insuranceRelevant).reduce((total, req) => {
      const photos = getPhotosForCategory(req.category);
      return total + Math.min(photos.length, req.minPhotos);
    }, 0);
  };

  const overallProgress = getOverallProgress();
  const missingRequired = getMissingRequiredPhotos();
  const insurancePhotoCount = getInsuranceRelevantCount();

  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardHeader className="pb-3">
        <CardTitle className="text-white text-lg flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Photo Documentation Requirements
        </CardTitle>
        
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-white/80">
            <span>Documentation Progress</span>
            <span>{Math.round(overallProgress)}% Complete</span>
          </div>
          <Progress value={overallProgress} className="h-2" />
          
          <div className="flex items-center justify-between text-xs text-white/60">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Scale className="h-3 w-3" />
                Legal Ready: {overallProgress >= 80 ? 'Yes' : 'No'}
              </span>
              <span className="flex items-center gap-1">
                <FileImage className="h-3 w-3" />
                Insurance Photos: {insurancePhotoCount}
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {/* Missing Requirements Alert */}
        {missingRequired.length > 0 && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5" />
              <div>
                <p className="text-red-200 text-sm font-medium">
                  {missingRequired.length} Required Photo{missingRequired.length > 1 ? 's' : ''} Missing
                </p>
                <p className="text-red-300 text-xs">
                  Complete all required photos before finishing the job
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Requirements List */}
        <div className="space-y-2">
          {requirements.map((requirement) => {
            const categoryPhotos = getPhotosForCategory(requirement.category);
            const { status, color, bgColor } = getRequirementStatus(requirement);
            
            return (
              <div 
                key={requirement.category}
                className="bg-white/5 rounded-lg p-3 border border-white/10"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-white font-medium text-sm">{requirement.name}</h4>
                      <div className="flex items-center gap-1">
                        {requirement.isRequired && (
                          <Badge variant="outline" className="bg-orange-500/20 text-orange-200 border-orange-500/30 text-xs">
                            Required
                          </Badge>
                        )}
                        {requirement.insuranceRelevant && (
                          <Badge variant="outline" className="bg-blue-500/20 text-blue-200 border-blue-500/30 text-xs">
                            Insurance
                          </Badge>
                        )}
                        {requirement.legalImportance === 'high' && (
                          <Badge variant="outline" className="bg-purple-500/20 text-purple-200 border-purple-500/30 text-xs">
                            Legal
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-white/70 text-xs">{requirement.description}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`${bgColor} ${color} border-current text-xs`}>
                      {categoryPhotos.length}/{requirement.minPhotos}
                    </Badge>
                    
                    {status === 'complete' ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <Button
                        onClick={() => onCaptureRequired(requirement.category)}
                        size="sm"
                        variant="outline"
                        className="bg-white/10 border-white/20 text-white hover:bg-white/20 h-7 px-2 text-xs"
                      >
                        <Camera className="h-3 w-3 mr-1" />
                        {categoryPhotos.length === 0 ? 'Capture' : 'Add More'}
                      </Button>
                    )}
                  </div>
                </div>
                
                {/* Photo thumbnails */}
                {categoryPhotos.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {categoryPhotos.slice(0, 4).map((photo) => (
                      <div key={photo.id} className="w-8 h-8 rounded overflow-hidden bg-white/5">
                        <img
                          src={photo.localUrl}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {categoryPhotos.length > 4 && (
                      <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                        <span className="text-white/70 text-xs">+{categoryPhotos.length - 4}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Compliance Status */}
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-white font-medium text-sm">Compliance Status</h4>
              <p className="text-white/70 text-xs">
                {overallProgress >= 100 
                  ? 'All required documentation complete' 
                  : `${missingRequired.length} requirement${missingRequired.length !== 1 ? 's' : ''} remaining`
                }
              </p>
            </div>
            <div className="text-right">
              <div className={`text-sm font-medium ${overallProgress >= 80 ? 'text-green-400' : 'text-yellow-400'}`}>
                {overallProgress >= 100 ? 'Ready to Submit' : 
                 overallProgress >= 80 ? 'Nearly Complete' : 'In Progress'}
              </div>
              <div className="text-xs text-white/60">
                {Math.round(overallProgress)}% Complete
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PhotoRequirementsValidator;