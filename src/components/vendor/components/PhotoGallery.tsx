import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Camera, 
  Image, 
  Trash2, 
  Eye, 
  Download,
  Plus,
  X 
} from 'lucide-react';
import { toast } from 'sonner';

interface Photo {
  url: string;
  timestamp: string;
  itemId?: string;
  category?: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
  onCapturePhoto: (itemId?: string) => void;
  onDeletePhoto: (photoUrl: string) => void;
  itemId?: string;
  category?: string;
  title: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  onCapturePhoto,
  onDeletePhoto,
  itemId,
  category,
  title
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  const filteredPhotos = itemId 
    ? photos.filter(photo => photo.itemId === itemId)
    : photos.filter(photo => !photo.category || photo.category === category);

  const handleCapturePhoto = async () => {
    setIsCapturing(true);
    try {
      // Simulate camera capture
      await new Promise(resolve => setTimeout(resolve, 1000));
      onCapturePhoto(itemId);
      toast.success('Photo captured successfully!');
    } catch (error) {
      toast.error('Failed to capture photo');
    } finally {
      setIsCapturing(false);
    }
  };

  const handleDeletePhoto = (photoUrl: string) => {
    onDeletePhoto(photoUrl);
    toast.success('Photo deleted');
    if (selectedPhoto === photoUrl) {
      setSelectedPhoto(null);
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'safety': return 'bg-red-100 text-red-800 border-red-200';
      case 'quality': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'documentation': return 'bg-green-100 text-green-800 border-green-200';
      case 'cleanup': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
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
              {filteredPhotos.length} photos
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {/* Photo Grid */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {filteredPhotos.map((photo, index) => (
              <div 
                key={`${photo.url}-${index}`}
                className="relative aspect-square bg-white/5 rounded-lg overflow-hidden cursor-pointer group"
                onClick={() => setSelectedPhoto(photo.url)}
              >
                <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                  <Image className="h-8 w-8 text-white/60" />
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                
                {/* Category badge */}
                {photo.category && (
                  <Badge 
                    variant="outline" 
                    className={`absolute top-1 left-1 text-xs ${getCategoryColor(photo.category)}`}
                  >
                    {photo.category}
                  </Badge>
                )}
                
                {/* Delete button */}
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeletePhoto(photo.url);
                  }}
                  size="sm"
                  variant="ghost"
                  className="absolute top-1 right-1 h-6 w-6 p-0 text-white hover:bg-red-500/20"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
            
            {/* Add Photo Button */}
            <Button
              onClick={handleCapturePhoto}
              disabled={isCapturing}
              className="aspect-square bg-white/10 border-2 border-dashed border-white/30 hover:bg-white/20 hover:border-white/50 text-white"
              variant="ghost"
            >
              {isCapturing ? (
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <Plus className="h-5 w-5" />
                  <Camera className="h-4 w-4" />
                </div>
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
            
            {filteredPhotos.length > 0 && (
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
          <div className="relative max-w-4xl max-h-full">
            <Button
              onClick={() => setSelectedPhoto(null)}
              size="sm"
              variant="ghost"
              className="absolute -top-12 right-0 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                <Image className="h-16 w-16 text-white/60" />
              </div>
              
              <div className="mt-4 flex justify-between items-center">
                <span className="text-white text-sm">
                  Captured: {new Date().toLocaleString()}
                </span>
                <div className="flex gap-2">
                  <Button
                    onClick={() => toast.success('Photo downloaded!')}
                    size="sm"
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button
                    onClick={() => {
                      handleDeletePhoto(selectedPhoto);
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

export default PhotoGallery;