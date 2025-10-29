import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Download, 
  Share2, 
  Maximize,
  ChevronLeft,
  ChevronRight,
  Info,
  MapPin,
  Clock
} from 'lucide-react';
import { JobPhoto } from '@/types/photo';

interface EnhancedPhotoViewerProps {
  photos: JobPhoto[];
  selectedIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onDelete: (photoId: string) => void;
}

const EnhancedPhotoViewer: React.FC<EnhancedPhotoViewerProps> = ({
  photos,
  selectedIndex,
  onClose,
  onNext,
  onPrevious,
  onDelete
}) => {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentPhoto = photos[selectedIndex];

  // Reset view when photo changes
  useEffect(() => {
    setZoom(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
  }, [selectedIndex]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          onPrevious();
          break;
        case 'ArrowRight':
          onNext();
          break;
        case '+':
        case '=':
          handleZoomIn();
          break;
        case '-':
          handleZoomOut();
          break;
        case 'r':
          handleRotate();
          break;
        case 'i':
          setShowInfo(!showInfo);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showInfo]);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.5, 5));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev / 1.5, 0.5));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleDoubleClick = () => {
    if (zoom === 1) {
      setZoom(2);
    } else {
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'before': return 'bg-blue-100 text-blue-800';
      case 'during': return 'bg-yellow-100 text-yellow-800';
      case 'after': return 'bg-green-100 text-green-800';
      case 'safety': return 'bg-red-100 text-red-800';
      case 'quality': return 'bg-purple-100 text-purple-800';
      case 'documentation': return 'bg-indigo-100 text-indigo-800';
      case 'cleanup': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!currentPhoto) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      {/* Header Controls */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-4">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className={getCategoryColor(currentPhoto.category)}>
              {currentPhoto.category}
            </Badge>
            <span className="text-sm opacity-80">
              {selectedIndex + 1} of {photos.length}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setShowInfo(!showInfo)}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Info className="h-4 w-4" />
            </Button>
            <Button
              onClick={toggleFullscreen}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Maximize className="h-4 w-4" />
            </Button>
            <Button
              onClick={onClose}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {photos.length > 1 && (
        <>
          <Button
            onClick={onPrevious}
            size="lg"
            variant="ghost"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:bg-white/20 h-12 w-12 rounded-full"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            onClick={onNext}
            size="lg"
            variant="ghost"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-white hover:bg-white/20 h-12 w-12 rounded-full"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </>
      )}

      {/* Image Container */}
      <div 
        className="flex-1 flex items-center justify-center overflow-hidden cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onDoubleClick={handleDoubleClick}
      >
        <img
          ref={imageRef}
          src={currentPhoto.localUrl}
          alt={currentPhoto.description || 'Job photo'}
          className="max-w-none transition-transform duration-200"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
            cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in'
          }}
          draggable={false}
        />
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <Button
              onClick={handleZoomOut}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
              disabled={zoom <= 0.5}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm px-2 min-w-16 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              onClick={handleZoomIn}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
              disabled={zoom >= 5}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              onClick={handleRotate}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <RotateCw className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => {
                const link = document.createElement('a');
                link.href = currentPhoto.localUrl!;
                link.download = currentPhoto.file_name;
                link.click();
              }}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Download className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => navigator.share?.({ 
                title: currentPhoto.description || 'Job Photo',
                url: currentPhoto.localUrl 
              })}
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Photo Info Panel */}
      {showInfo && (
        <div className="absolute top-16 right-4 w-80 bg-black/90 backdrop-blur-sm rounded-lg p-4 text-white max-h-96 overflow-y-auto">
          <h3 className="font-semibold mb-3">Photo Information</h3>
          
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-white/70">Category:</span>
              <Badge variant="outline" className={`ml-2 ${getCategoryColor(currentPhoto.category)}`}>
                {currentPhoto.category}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-white/70" />
              <span>{new Date(currentPhoto.created_at).toLocaleString()}</span>
            </div>
            
            {currentPhoto.gps_coordinates && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-white/70" />
                <span>
                  {currentPhoto.gps_coordinates.latitude.toFixed(4)}, 
                  {currentPhoto.gps_coordinates.longitude.toFixed(4)}
                </span>
              </div>
            )}
            
            <div>
              <span className="text-white/70">Size:</span>
              <span className="ml-2">
                {currentPhoto.file_size ? `${(currentPhoto.file_size / 1024 / 1024).toFixed(1)} MB` : 'Unknown'}
              </span>
            </div>
            
            {currentPhoto.description && (
              <div>
                <span className="text-white/70">Description:</span>
                <p className="mt-1 text-white/90">{currentPhoto.description}</p>
              </div>
            )}
            
            {currentPhoto.voice_note_transcript && (
              <div>
                <span className="text-white/70">Voice Note:</span>
                <p className="mt-1 text-white/90 italic">{currentPhoto.voice_note_transcript}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedPhotoViewer;