import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Camera, 
  Image, 
  Trash2, 
  Eye, 
  Download,
  Plus,
  X,
  Mic,
  MicOff,
  Play,
  Pause,
  FileText,
  MapPin,
  Clock,
  Upload,
  Grid3X3,
  List
} from 'lucide-react';
import { toast } from 'sonner';
import { PhotoService } from '@/services/photoService';
import { JobPhoto } from '@/types/photo';
import PhotoBulkActions from './PhotoBulkActions';
import EnhancedPhotoViewer from './EnhancedPhotoViewer';
import PhotoRequirementsValidator from './PhotoRequirementsValidator';

interface EnhancedPhotoGalleryProps {
  maintenanceRequestId: string;
  checklistItemId?: string;
  category?: JobPhoto['category'];
  title: string;
  onPhotosChange?: (photos: JobPhoto[]) => void;
}

const EnhancedPhotoGallery: React.FC<EnhancedPhotoGalleryProps> = ({
  maintenanceRequestId,
  checklistItemId,
  category = 'general',
  title,
  onPhotosChange
}) => {
  const [photos, setPhotos] = useState<JobPhoto[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<JobPhoto | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [voiceRecorder, setVoiceRecorder] = useState<any>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordingInterval, setRecordingInterval] = useState<NodeJS.Timeout | null>(null);
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showRequirements, setShowRequirements] = useState(true);

  // Filter photos based on search and category
  const filteredPhotos = useMemo(() => {
    return photos.filter(photo => {
      const matchesSearch = searchQuery === '' || 
        photo.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        photo.file_name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = categoryFilter === 'all' || photo.category === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });
  }, [photos, searchQuery, categoryFilter]);

  useEffect(() => {
    loadPhotos();
  }, [maintenanceRequestId, checklistItemId]);

  const loadPhotos = async () => {
    try {
      const loadedPhotos = checklistItemId 
        ? await PhotoService.getPhotosForChecklistItem(maintenanceRequestId, checklistItemId)
        : await PhotoService.getPhotosForJob(maintenanceRequestId);
      
      // Add public URLs
      const photosWithUrls = loadedPhotos.map(photo => ({
        ...photo,
        localUrl: PhotoService.getPhotoUrl(photo.file_path)
      }));
      
      setPhotos(photosWithUrls);
      onPhotosChange?.(photosWithUrls);
    } catch (error) {
      console.error('Error loading photos:', error);
      toast.error('Failed to load photos');
    }
  };

  const handleCapturePhoto = async () => {
    setIsCapturing(true);
    try {
      const photo = await PhotoService.capturePhoto({
        quality: 90,
        allowEditing: false,
        correctOrientation: true
      });

      if (photo) {
        const result = await PhotoService.uploadPhoto(
          photo,
          maintenanceRequestId,
          checklistItemId,
          category
        );

        if (result.success && result.photo) {
          const photoWithUrl = {
            ...result.photo,
            localUrl: PhotoService.getPhotoUrl(result.photo.file_path)
          };
          setPhotos(prev => [...prev, photoWithUrl]);
          onPhotosChange?.([...photos, photoWithUrl]);
          toast.success('Photo captured and uploaded successfully!');
        } else {
          toast.error(result.error || 'Failed to upload photo');
        }
      }
    } catch (error: any) {
      console.error('Error capturing photo:', error);
      
      // Check if we're in an iframe and camera was blocked
      const isInIframe = window.self !== window.top;
      const isPermissionError = error?.message?.includes('permission') || 
                                error?.name === 'NotAllowedError' ||
                                error?.message?.includes('denied');
      
      if (isInIframe && isPermissionError) {
        toast.error('Camera blocked in preview. Opening in new window...', {
          action: {
            label: 'Open in New Tab',
            onClick: () => window.open(window.location.href, '_blank')
          }
        });
      } else {
        toast.error('Failed to capture photo');
      }
    } finally {
      setIsCapturing(false);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    try {
      const success = await PhotoService.deletePhoto(photoId);
      if (success) {
        const updatedPhotos = photos.filter(p => p.id !== photoId);
        setPhotos(updatedPhotos);
        onPhotosChange?.(updatedPhotos);
        toast.success('Photo deleted');
      } else {
        toast.error('Failed to delete photo');
      }
    } catch (error) {
      console.error('Error deleting photo:', error);
      toast.error('Failed to delete photo');
    }
  };

  const handleSaveDescription = async (photoId: string) => {
    try {
      const success = await PhotoService.updatePhotoDescription(photoId, description);
      if (success) {
        setPhotos(prev => prev.map(p => 
          p.id === photoId ? { ...p, description } : p
        ));
        setEditingPhoto(null);
        setDescription('');
        toast.success('Description saved');
      } else {
        toast.error('Failed to save description');
      }
    } catch (error) {
      console.error('Error saving description:', error);
      toast.error('Failed to save description');
    }
  };

  const startVoiceRecording = async () => {
    try {
      setIsRecording(true);
      setRecordingTime(0);
      
      const result = await PhotoService.recordVoiceNote();
      setVoiceRecorder(result);
      
      // Start timer
      const interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      setRecordingInterval(interval);
      
    } catch (error) {
      console.error('Error starting voice recording:', error);
      toast.error('Failed to start voice recording');
      setIsRecording(false);
    }
  };

  const stopVoiceRecording = () => {
    if (voiceRecorder?.recorder && voiceRecorder.recorder.state === 'recording') {
      voiceRecorder.recorder.stop();
    }
    
    if (recordingInterval) {
      clearInterval(recordingInterval);
      setRecordingInterval(null);
    }
    
    setIsRecording(false);
    setRecordingTime(0);
  };

  const formatRecordingTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'before': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'during': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'after': return 'bg-green-100 text-green-800 border-green-200';
      case 'safety': return 'bg-red-100 text-red-800 border-red-200';
      case 'quality': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'documentation': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'cleanup': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <>
      <Card className="bg-white/10 backdrop-blur-sm border-white/20">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-lg flex items-center gap-2">
              <Image className="h-5 w-5" />
              {title}
            </CardTitle>
            <Badge variant="outline" className="bg-white/10 text-white border-white/20">
              {photos.length} photos
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {/* Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
            {photos.map((photo) => (
              <div 
                key={photo.id}
                className="relative aspect-square bg-white/5 rounded-lg overflow-hidden group"
              >
                <img
                  src={photo.localUrl}
                  alt={photo.description || 'Job photo'}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setSelectedPhoto(photo)}
                />
                
                {/* Overlay with info */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                  <div className="flex justify-between items-start">
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getCategoryColor(photo.category)}`}
                    >
                      {photo.category}
                    </Badge>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePhoto(photo.id);
                      }}
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0 text-white hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  
                  <div className="text-center">
                    <Button
                      onClick={() => setSelectedPhoto(photo)}
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </div>
                </div>

                {/* Description indicator */}
                {photo.description && (
                  <div className="absolute bottom-1 left-1">
                    <FileText className="h-3 w-3 text-white bg-black/50 rounded p-0.5" />
                  </div>
                )}

                {/* GPS indicator */}
                {photo.gps_coordinates && (
                  <div className="absolute bottom-1 right-1">
                    <MapPin className="h-3 w-3 text-white bg-black/50 rounded p-0.5" />
                  </div>
                )}
              </div>
            ))}
            
            {/* Add Photo Button */}
            <Button
              onClick={handleCapturePhoto}
              disabled={isCapturing}
              className="aspect-square bg-white/10 border-2 border-dashed border-white/30 hover:bg-white/20 hover:border-white/50 text-white flex flex-col items-center justify-center gap-2"
              variant="ghost"
            >
              {isCapturing ? (
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <Plus className="h-6 w-6" />
                  <Camera className="h-5 w-5" />
                  <span className="text-xs">Take Photo</span>
                </>
              )}
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button
              onClick={handleCapturePhoto}
              disabled={isCapturing}
              size="sm"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Camera className="h-4 w-4 mr-2" />
              {isCapturing ? 'Capturing...' : 'Take Photo'}
            </Button>
            
            {photos.length > 0 && (
              <Button
                onClick={() => toast.success('Photos exported successfully!')}
                size="sm"
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Photo Viewer Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full w-full">
            <Button
              onClick={() => setSelectedPhoto(null)}
              size="sm"
              variant="ghost"
              className="absolute -top-12 right-0 text-white hover:bg-white/20 z-10"
            >
              <X className="h-5 w-5" />
            </Button>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20">
              {/* Photo */}
              <div className="relative">
                <img
                  src={selectedPhoto.localUrl}
                  alt={selectedPhoto.description || 'Job photo'}
                  className="w-full max-h-[60vh] object-contain"
                />
                
                {/* Photo metadata overlay */}
                <div className="absolute top-4 left-4 bg-black/70 rounded-lg p-2 text-white text-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(selectedPhoto.created_at).toLocaleString()}</span>
                  </div>
                  {selectedPhoto.gps_coordinates && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span>GPS: {selectedPhoto.gps_coordinates.latitude.toFixed(4)}, {selectedPhoto.gps_coordinates.longitude.toFixed(4)}</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Description Section */}
              <div className="p-4 space-y-4">
                {editingPhoto === selectedPhoto.id ? (
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Add a description for this photo..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                      rows={3}
                    />
                    
                    {/* Voice Recording Controls */}
                    <div className="flex items-center gap-2">
                      {!isRecording ? (
                        <Button
                          onClick={startVoiceRecording}
                          size="sm"
                          variant="outline"
                          className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                          <Mic className="h-4 w-4 mr-2" />
                          Voice Note
                        </Button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={stopVoiceRecording}
                            size="sm"
                            variant="outline"
                            className="bg-red-500/20 border-red-500/30 text-red-200 hover:bg-red-500/30"
                          >
                            <MicOff className="h-4 w-4 mr-2" />
                            Stop ({formatRecordingTime(recordingTime)})
                          </Button>
                          <div className="text-white text-sm animate-pulse">Recording...</div>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleSaveDescription(selectedPhoto.id)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        Save Description
                      </Button>
                      <Button
                        onClick={() => {
                          setEditingPhoto(null);
                          setDescription('');
                        }}
                        size="sm"
                        variant="outline"
                        className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {selectedPhoto.description ? (
                      <div className="bg-white/5 rounded-lg p-3">
                        <p className="text-white text-sm">{selectedPhoto.description}</p>
                        {selectedPhoto.voice_note_transcript && (
                          <div className="mt-2 pt-2 border-t border-white/10">
                            <div className="flex items-center gap-2 text-white/70 text-xs mb-1">
                              <Mic className="h-3 w-3" />
                              <span>Voice transcript:</span>
                            </div>
                            <p className="text-white/90 text-xs italic">{selectedPhoto.voice_note_transcript}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-white/50 text-sm text-center py-2">
                        No description added
                      </div>
                    )}
                    
                    <Button
                      onClick={() => {
                        setEditingPhoto(selectedPhoto.id);
                        setDescription(selectedPhoto.description || '');
                      }}
                      size="sm"
                      variant="outline"
                      className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      {selectedPhoto.description ? 'Edit Description' : 'Add Description'}
                    </Button>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = selectedPhoto.localUrl!;
                      link.download = selectedPhoto.file_name;
                      link.click();
                    }}
                    size="sm"
                    variant="outline"
                    className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button
                    onClick={() => {
                      handleDeletePhoto(selectedPhoto.id);
                      setSelectedPhoto(null);
                    }}
                    size="sm"
                    variant="outline"
                    className="bg-red-500/20 border-red-500/30 text-red-200 hover:bg-red-500/30"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EnhancedPhotoGallery;