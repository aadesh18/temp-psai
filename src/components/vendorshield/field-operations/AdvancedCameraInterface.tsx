import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Camera, 
  Lightbulb,
  LightbulbOff,
  RotateCw,
  Grid3X3,
  Eye,
  Brain,
  CheckCircle,
  AlertTriangle,
  Zap,
  Download,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';
import { useFieldOperations } from '@/hooks/useFieldOperations';

interface AdvancedCameraInterfaceProps {
  jobId: string;
  onPhotoCapture?: (photoData: any) => void;
}

const AdvancedCameraInterface: React.FC<AdvancedCameraInterfaceProps> = ({
  jobId,
  onPhotoCapture
}) => {
  const [isCamera, setIsCamera] = useState(false);
  const [photos, setPhotos] = useState<any[]>([]);
  const [currentPhoto, setCurrentPhoto] = useState<string | null>(null);
  const [flashMode, setFlashMode] = useState<'auto' | 'on' | 'off'>('auto');
  const [gridEnabled, setGridEnabled] = useState(false);
  const [aiAnalysisEnabled, setAiAnalysisEnabled] = useState(true);
  const [cameraMode, setCameraMode] = useState<'photo' | 'video'>('photo');
  const [selectedCategory, setSelectedCategory] = useState('general');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  const { uploadJobPhoto, loading } = useFieldOperations(jobId);

  const photoCategories = [
    { id: 'before', label: 'Before Work', color: 'bg-red-600' },
    { id: 'progress', label: 'Work Progress', color: 'bg-yellow-600' },
    { id: 'after', label: 'After Completion', color: 'bg-green-600' },
    { id: 'damage', label: 'Damage Assessment', color: 'bg-orange-600' },
    { id: 'safety', label: 'Safety Issue', color: 'bg-red-700' },
    { id: 'materials', label: 'Materials Used', color: 'bg-blue-600' },
    { id: 'general', label: 'General Documentation', color: 'bg-gray-600' }
  ];

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsCamera(true);
      }
    } catch (error) {
      console.error('Camera access error:', error);
      toast.error('Camera access denied. Please enable camera permissions.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCamera(false);
  };

  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');
    
    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    canvas.toBlob(async (blob) => {
      if (!blob) return;

      try {
        const file = new File([blob], `photo_${Date.now()}.jpg`, { type: 'image/jpeg' });
        
        // Upload to Supabase
        const photoUrl = await uploadJobPhoto(file, {
          category: selectedCategory,
          timestamp: new Date().toISOString(),
          gps_coordinates: await getCurrentLocation(),
          ai_analysis_enabled: aiAnalysisEnabled
        });

        const newPhoto = {
          id: Date.now(),
          url: photoUrl,
          category: selectedCategory,
          timestamp: new Date(),
          aiAnalysis: aiAnalysisEnabled ? await simulateAIAnalysis(photoUrl) : null
        };

        setPhotos(prev => [...prev, newPhoto]);
        setCurrentPhoto(photoUrl);
        onPhotoCapture?.(newPhoto);
        
        toast.success('Photo captured and uploaded successfully');
        
        if (aiAnalysisEnabled) {
          toast.success('AI analysis started - results will appear shortly');
        }
      } catch (error) {
        console.error('Photo capture error:', error);
        toast.error('Failed to save photo');
      }
    }, 'image/jpeg', 0.95);
  };

  const getCurrentLocation = (): Promise<{lat: number, lng: number} | null> => {
    return new Promise((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
          },
          () => resolve(null),
          { enableHighAccuracy: true, timeout: 5000 }
        );
      } else {
        resolve(null);
      }
    });
  };

  const simulateAIAnalysis = async (photoUrl: string): Promise<any> => {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      confidence: 0.95,
      detectedObjects: ['pipe', 'wrench', 'leak'],
      safetyIssues: [],
      qualityScore: 8.5,
      recommendations: [
        'Good documentation angle',
        'Clear visibility of work area',
        'Consider additional lighting for detail shots'
      ]
    };
  };

  const deletePhoto = (photoId: number) => {
    setPhotos(prev => prev.filter(p => p.id !== photoId));
    toast.success('Photo deleted');
  };

  return (
    <div className="space-y-6">
      {/* Camera Controls */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Camera className="h-5 w-5" />
            AI-Enhanced Camera
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Category Selection */}
          <div>
            <p className="text-white/80 text-sm mb-3">Photo Category</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {photoCategories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`text-xs ${
                    selectedCategory === category.id 
                      ? `${category.color} text-white` 
                      : 'border-white/20 text-white hover:bg-white/10'
                  }`}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Camera Settings */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFlashMode(flashMode === 'auto' ? 'off' : 'auto')}
                className="border-white/20 text-white hover:bg-white/10"
              >
                {flashMode === 'auto' ? <Lightbulb className="h-4 w-4" /> : <LightbulbOff className="h-4 w-4" />}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setGridEnabled(!gridEnabled)}
                className={`border-white/20 text-white hover:bg-white/10 ${
                  gridEnabled ? 'bg-white/20' : ''
                }`}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAiAnalysisEnabled(!aiAnalysisEnabled)}
                className={`border-white/20 text-white hover:bg-white/10 ${
                  aiAnalysisEnabled ? 'bg-purple-600/30 border-purple-400' : ''
                }`}
              >
                <Brain className="h-4 w-4" />
              </Button>
            </div>

            {!isCamera ? (
              <Button onClick={startCamera} className="bg-blue-600 hover:bg-blue-700">
                <Camera className="h-4 w-4 mr-2" />
                Start Camera
              </Button>
            ) : (
              <Button onClick={stopCamera} variant="outline" className="border-white/20 text-white">
                Stop Camera
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Camera View */}
      {isCamera && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              
              {/* Grid Overlay */}
              {gridEnabled && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="w-full h-full grid grid-cols-3 grid-rows-3">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={i} className="border border-white/30"></div>
                    ))}
                  </div>
                </div>
              )}

              {/* Camera Controls Overlay */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <Button
                  onClick={capturePhoto}
                  disabled={loading}
                  className="h-16 w-16 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/50 hover:bg-white/30"
                >
                  <Camera className="h-8 w-8 text-white" />
                </Button>
              </div>

              {/* Category Indicator */}
              <div className="absolute top-4 left-4">
                <Badge 
                  className={`${photoCategories.find(c => c.id === selectedCategory)?.color} text-white`}
                >
                  {photoCategories.find(c => c.id === selectedCategory)?.label}
                </Badge>
              </div>

              {/* AI Analysis Indicator */}
              {aiAnalysisEnabled && (
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className="border-purple-400 text-purple-400">
                    <Brain className="h-3 w-3 mr-1" />
                    AI Analysis ON
                  </Badge>
                </div>
              )}
            </div>
            
            <canvas ref={canvasRef} className="hidden" />
          </CardContent>
        </Card>
      )}

      {/* Photo Gallery */}
      {photos.length > 0 && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Captured Photos ({photos.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {photos.map((photo) => (
                <div key={photo.id} className="relative group">
                  <img
                    src={photo.url}
                    alt={`Photo ${photo.id}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  
                  {/* Photo Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(photo.url, '_blank')}
                        className="text-white hover:bg-white/20"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deletePhoto(photo.id)}
                        className="text-red-400 hover:bg-red-600/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Photo Info */}
                  <div className="absolute bottom-2 left-2 right-2">
                    <Badge 
                      className={`${photoCategories.find(c => c.id === photo.category)?.color} text-white text-xs`}
                    >
                      {photoCategories.find(c => c.id === photo.category)?.label}
                    </Badge>
                    <p className="text-white/80 text-xs mt-1">
                      {new Date(photo.timestamp).toLocaleTimeString()}
                    </p>
                  </div>

                  {/* AI Analysis Results */}
                  {photo.aiAnalysis && (
                    <div className="absolute top-2 right-2">
                      <Badge variant="outline" className="border-green-400 text-green-400 text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        AI: {(photo.aiAnalysis.confidence * 100).toFixed(0)}%
                      </Badge>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Analysis Results */}
      {currentPhoto && photos.find(p => p.url === currentPhoto)?.aiAnalysis && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-400" />
              AI Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const analysis = photos.find(p => p.url === currentPhoto)?.aiAnalysis;
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">
                        {(analysis.confidence * 100).toFixed(0)}%
                      </div>
                      <div className="text-white/60 text-sm">Confidence</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">
                        {analysis.detectedObjects.length}
                      </div>
                      <div className="text-white/60 text-sm">Objects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-400">
                        {analysis.qualityScore}/10
                      </div>
                      <div className="text-white/60 text-sm">Quality</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-400">
                        {analysis.safetyIssues.length}
                      </div>
                      <div className="text-white/60 text-sm">Safety Issues</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-medium mb-2">Detected Objects</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.detectedObjects.map((obj: string, index: number) => (
                        <Badge key={index} variant="outline" className="border-blue-400 text-blue-400">
                          {obj}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-medium mb-2">Recommendations</h4>
                    <ul className="space-y-1">
                      {analysis.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="text-white/80 text-sm flex items-start gap-2">
                          <Zap className="h-3 w-3 text-yellow-400 mt-0.5 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AdvancedCameraInterface;