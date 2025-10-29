import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, TrendingUp, MapPin, CheckCircle, Circle, AlertTriangle, Camera, MicOff, Mic, PenTool, User, Clock, Send } from 'lucide-react';
import { toast } from 'sonner';
import { useJobChecklist } from '@/hooks/useJobChecklist';
import JobTimer from './JobTimer';
import PhotoGallery from './PhotoGallery';
import MaterialsTracker from './MaterialsTracker';
import ProgressRing from './ProgressRing';
import FullPageChecklist from './checklist/FullPageChecklist';
import CategoryFilter from './checklist/CategoryFilter';
import ChecklistItemComponent from './checklist/ChecklistItem';

interface EnhancedJobChecklistPageProps {
  job: any;
  onBack: () => void;
  onComplete: () => void;
}

const EnhancedJobChecklistPage: React.FC<EnhancedJobChecklistPageProps> = ({ 
  job, 
  onBack, 
  onComplete 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [completionNotes, setCompletionNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isListening, setIsListening] = useState(false);
  const [isFullPageChecklist, setIsFullPageChecklist] = useState(false);

  const {
    checklist,
    jobTimer,
    materials,
    isOnBreak,
    progressStats,
    formatTime,
    toggleChecklistItem,
    addPhotoToItem,
    updateItemNotes,
    addMaterial,
    removeMaterial,
    updateMaterial,
    startBreak,
    endBreak,
    pauseTimer,
    resumeTimer,
    completeJobSession
  } = useJobChecklist(job.id);

  const [photos, setPhotos] = useState<any[]>([]);

  // Load existing photos on mount
  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const { PhotoService } = await import('@/services/photoService');
        const loadedPhotos = await PhotoService.getPhotosForJob(job.id);
        const photosWithUrls = loadedPhotos.map(p => ({
          url: PhotoService.getPhotoUrl(p.file_path),
          timestamp: p.created_at,
          itemId: p.checklist_item_id ?? undefined,
          category: p.category
        }));
        setPhotos(photosWithUrls);
      } catch (error) {
        console.error('Error loading photos:', error);
      }
    };
    loadPhotos();
  }, [job.id]);

  const allRequiredCompleted = progressStats.required === 0;
  const overallProgress = Math.round((progressStats.completed / progressStats.total) * 100);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'safety': return 'bg-red-500/20 text-red-200 border-red-500/30';
      case 'quality': return 'bg-blue-500/20 text-blue-200 border-blue-500/30';
      case 'documentation': return 'bg-green-500/20 text-green-200 border-green-500/30';
      case 'cleanup': return 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-200 border-gray-500/30';
    }
  };

  const filteredChecklist = activeCategory === 'all' 
    ? checklist 
    : checklist.filter(item => item.category === activeCategory);

  // Voice recognition for notes (mock implementation)
  const startVoiceRecognition = () => {
    setIsListening(true);
    // Mock voice recognition
    setTimeout(() => {
      setIsListening(false);
      toast.success('Voice note recorded successfully!');
    }, 3000);
  };

  // Setup canvas context
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configure drawing context
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = 'source-over';
  }, []);

  // Get coordinates from mouse or touch event
  const getEventCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    
    // Handle touch events
    if ('touches' in e) {
      const touch = e.touches[0] || e.changedTouches[0];
      if (!touch) return { x: 0, y: 0 };
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };
    }
    
    // Handle mouse events
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  // Signature canvas handling
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault(); // Prevent scrolling on touch devices
    e.stopPropagation(); // Prevent event bubbling
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { x, y } = getEventCoordinates(e);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault(); // Prevent scrolling on touch devices
    e.stopPropagation(); // Prevent event bubbling
    
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const { x, y } = getEventCoordinates(e);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSignature(true);
  };

  const stopDrawing = (e?: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (e) {
      e.preventDefault(); // Prevent scrolling on touch devices
      e.stopPropagation(); // Prevent event bubbling
    }
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Reconfigure canvas context after clearing
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = 'source-over';
    
    setHasSignature(false);
  };

  const handlePhotoCapture = async (itemId?: string) => {
    try {
      const { PhotoService } = await import('@/services/photoService');
      const photo = await PhotoService.capturePhoto({ 
        quality: 90, 
        correctOrientation: true 
      });
      
      if (!photo) return;

      const category = itemId ? checklist.find(i => i.id === itemId)?.category : 'general';
      const result = await PhotoService.uploadPhoto(photo, job.id, itemId, category as any);

      if (!result.success || !result.photo) {
        toast.error(result.error || 'Failed to upload photo');
        return;
      }

      const publicUrl = PhotoService.getPhotoUrl(result.photo.file_path);

      setPhotos(prev => [...prev, {
        url: publicUrl,
        timestamp: result.photo.created_at,
        itemId: result.photo.checklist_item_id ?? undefined,
        category: result.photo.category
      }]);

      if (itemId) {
        addPhotoToItem(itemId, publicUrl);
      }

      toast.success('Photo captured and uploaded');
    } catch (err) {
      console.error('Photo capture error:', err);
      toast.error('Failed to capture photo');
    }
  };

  const handleDeletePhoto = (photoUrl: string) => {
    setPhotos(prev => prev.filter(photo => photo.url !== photoUrl));
  };

  const handleSubmit = async () => {
    if (!allRequiredCompleted) {
      toast.error('Please complete all required checklist items');
      return;
    }

    if (!hasSignature) {
      toast.error('Electronic signature is required');
      return;
    }

    // Navigate to job notes instead of completing immediately
    toast.success('Checklist completed! Please add job notes to finish.');
    onComplete();
  };

  // If full-page checklist is active, render it at the top level
  if (isFullPageChecklist) {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-red-600 via-black to-red-900">
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
        
        <div className="relative z-10 flex flex-col h-full">
          <FullPageChecklist
            filteredChecklist={filteredChecklist}
            activeCategory={activeCategory}
            progressStats={progressStats}
            isListening={isListening}
            onBack={() => setIsFullPageChecklist(false)}
            onCategoryChange={setActiveCategory}
            onToggleItem={toggleChecklistItem}
            onPhotoCapture={handlePhotoCapture}
            onUpdateNotes={updateItemNotes}
            onStartVoiceRecognition={startVoiceRecognition}
            getCategoryColor={getCategoryColor}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-red-600 via-black to-red-900 overflow-y-auto">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 min-h-full flex flex-col pb-safe">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm border-b border-white/10">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <h1 className="text-white font-semibold">Enhanced Job Checklist</h1>
            <p className="text-white/70 text-sm">{overallProgress}% Complete</p>
          </div>
          <div className="flex items-center gap-2">
            <ProgressRing 
              progress={overallProgress} 
              size={40} 
              strokeWidth={4}
              showPercentage={false}
            />
          </div>
        </div>

        {/* Job Info & Timer */}
        <div className="p-4 bg-black/10 backdrop-blur-sm border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Job Info */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="h-4 w-4 text-red-400" />
                <span className="text-white font-medium">{job?.propertyName}</span>
              </div>
              <p className="text-white/80 text-sm mb-3">{job?.title}</p>
              
              {/* Category Progress */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(progressStats.byCategory).map(([category, stats]) => (
                  <div key={category} className="bg-white/5 rounded px-2 py-1">
                    <span className="text-white/70 capitalize">{category}:</span>
                    <span className="text-white ml-1">{stats.completed}/{stats.total}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timer */}
            <JobTimer
              elapsedTime={formatTime(jobTimer.elapsedSeconds)}
              isRunning={jobTimer.isRunning}
              isOnBreak={isOnBreak}
              estimatedDuration={job?.estimatedDuration || "1-2 hours"}
              onPause={pauseTimer}
              onResume={resumeTimer}
              onStartBreak={startBreak}
              onEndBreak={endBreak}
            />
          </div>
        </div>

        <div className="flex-1">
          {/* Tabbed View */}
          <Tabs defaultValue="checklist" className="flex flex-col">
              <TabsList className="grid w-full grid-cols-4 bg-black/20 border-b border-white/10 sticky top-0 z-10">
                <TabsTrigger value="checklist" className="text-white data-[state=active]:bg-white/20">
                  Checklist
                </TabsTrigger>
                <TabsTrigger value="photos" className="text-white data-[state=active]:bg-white/20">
                  Photos
                </TabsTrigger>
                <TabsTrigger value="materials" className="text-white data-[state=active]:bg-white/20">
                  Materials
                </TabsTrigger>
                <TabsTrigger value="summary" className="text-white data-[state=active]:bg-white/20">
                  Summary
                </TabsTrigger>
              </TabsList>

            {/* Checklist Tab */}
            <TabsContent value="checklist" className="flex-1 overflow-y-auto p-4 space-y-3">
              {/* Full Screen Button */}
              <div className="mb-4">
                <Button
                  onClick={() => setIsFullPageChecklist(true)}
                  variant="outline"
                  size="sm"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  📋 Open Full Screen Checklist
                </Button>
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 mb-4 overflow-x-auto">
                <Button
                  onClick={() => setActiveCategory('all')}
                  size="sm"
                  variant={activeCategory === 'all' ? 'default' : 'outline'}
                  className={activeCategory === 'all' 
                    ? 'bg-white/20 text-white' 
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  }
                >
                  All ({progressStats.total})
                </Button>
                {['safety', 'quality', 'documentation', 'cleanup'].map(category => (
                  <Button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    size="sm"
                    variant={activeCategory === category ? 'default' : 'outline'}
                    className={activeCategory === category 
                      ? getCategoryColor(category) 
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                    }
                  >
                    {category} ({progressStats.byCategory[category as keyof typeof progressStats.byCategory]?.total || 0})
                  </Button>
                ))}
              </div>

              {/* Checklist Items */}
              {filteredChecklist.map((item, index) => (
                <Card key={item.id} className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleChecklistItem(item.id)}
                        className="mt-1 flex-shrink-0"
                      >
                        {item.isCompleted ? (
                          <CheckCircle className="h-6 w-6 text-green-400" />
                        ) : (
                          <Circle className="h-6 w-6 text-white/40" />
                        )}
                      </button>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className={`font-medium ${item.isCompleted ? 'text-white/70 line-through' : 'text-white'}`}>
                            {index + 1}. {item.title}
                          </h3>
                          <Badge variant="outline" className={getCategoryColor(item.category)}>
                            {item.category}
                          </Badge>
                          {item.isRequired && (
                            <AlertTriangle className="h-4 w-4 text-orange-400" />
                          )}
                        </div>
                        
                        <p className="text-white/80 text-sm mb-3">{item.description}</p>
                        
                        {item.requiresPhoto && (
                          <div className="mb-3 flex gap-2">
                            <Button
                              onClick={() => handlePhotoCapture(item.id)}
                              variant="outline"
                              size="sm"
                              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                            >
                              <Camera className="h-4 w-4 mr-2" />
                              {item.photoUrls?.length ? `${item.photoUrls.length} Photos` : 'Capture Photo'}
                            </Button>
                            {item.photoUrls?.length ? (
                              <Badge variant="outline" className="bg-green-500/20 text-green-200 border-green-500/30">
                                ✓ Photos Added
                              </Badge>
                            ) : null}
                          </div>
                        )}
                        
                        <div className="flex gap-2">
                          <Textarea
                            placeholder="Add notes (optional)..."
                            value={item.notes || ''}
                            onChange={(e) => updateItemNotes(item.id, e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder-white/50 text-sm flex-1"
                            rows={2}
                          />
                          <Button
                            onClick={startVoiceRecognition}
                            size="sm"
                            variant="outline"
                            className="bg-white/10 border-white/20 text-white hover:bg-white/20 px-3"
                          >
                            {isListening ? (
                              <MicOff className="h-4 w-4 text-red-400" />
                            ) : (
                              <Mic className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Photos Tab */}
            <TabsContent value="photos" className="flex-1 overflow-y-auto p-4">
              <PhotoGallery
                photos={photos}
                onCapturePhoto={handlePhotoCapture}
                onDeletePhoto={handleDeletePhoto}
                title="Job Documentation Photos"
              />
            </TabsContent>

            {/* Materials Tab */}
            <TabsContent value="materials" className="flex-1 overflow-y-auto p-4">
              <MaterialsTracker
                materials={materials}
                onAddMaterial={addMaterial}
                onUpdateMaterial={updateMaterial}
                onRemoveMaterial={removeMaterial}
              />
            </TabsContent>

            {/* Summary Tab */}
            <TabsContent value="summary" className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Overall Progress */}
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Job Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <ProgressRing progress={overallProgress} size={80} />
                      <p className="text-white/70 text-sm mt-2">Overall Progress</p>
                    </div>
                    <div className="space-y-2 text-left">
                      <div className="text-white">
                        <span className="text-2xl font-bold">{formatTime(jobTimer.elapsedSeconds)}</span>
                        <span className="text-white/70 text-sm ml-2">elapsed</span>
                      </div>
                      <div className="text-white/70 text-sm space-y-1">
                        <div>Completed: {progressStats.completed}/{progressStats.total}</div>
                        <div>Remaining: {progressStats.required} required</div>
                        <div>Photos: {photos.length}</div>
                        <div>Materials: {materials.length} items</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Completion Requirements */}
              {!allRequiredCompleted && (
                <Card className="bg-red-500/10 border-red-500/20 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <h3 className="text-red-200 font-medium mb-2">Remaining Requirements</h3>
                    <div className="space-y-1 text-sm text-red-200/80">
                      {checklist.filter(item => item.isRequired && !item.isCompleted).map(item => (
                        <div key={item.id}>• {item.title}</div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
          </div>

        {/* Electronic Signature Section */}
        {allRequiredCompleted && (
          <div className="p-4 bg-black/20 backdrop-blur-sm border-t border-white/10">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-lg flex items-center gap-2">
                  <PenTool className="h-5 w-5" />
                  Electronic Signature
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-white/90 text-sm mb-2">
                    I acknowledge that I have completed all required checklist items and performed the work to professional standards. 
                    I certify that all safety protocols were followed and the work area has been properly cleaned.
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-2 mb-3">
                  <canvas
                    ref={canvasRef}
                    width={300}
                    height={120}
                    className="border border-gray-300 rounded cursor-crosshair w-full"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                  />
                </div>
                
                <div className="flex gap-2 mb-4">
                  <Button
                    onClick={clearSignature}
                    variant="outline"
                    size="sm"
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    Clear
                  </Button>
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <User className="h-4 w-4" />
                    <span>Technician: John Smith</span>
                  </div>
                </div>

                <Textarea
                  placeholder="Additional completion notes (optional)..."
                  value={completionNotes}
                  onChange={(e) => setCompletionNotes(e.target.value)}
                  className="bg-white/5 border-white/20 text-white placeholder-white/50 mb-4"
                  rows={3}
                />
              </CardContent>
            </Card>

            <Button
              onClick={handleSubmit}
              disabled={!hasSignature || isSubmitting}
              className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Clock className="h-4 w-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Complete Job & Submit Checklist
                </>
              )}
            </Button>
          </div>
        )}

        {/* Progress Footer for incomplete checklist */}
        {!allRequiredCompleted && (
          <div className="p-4 bg-black/20 backdrop-blur-sm border-t border-white/10">
            <div className="text-center">
              <p className="text-white/90 font-medium mb-2">
                Complete {progressStats.required} more required items
              </p>
              <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${overallProgress}%` }}
                ></div>
              </div>
              <p className="text-white/70 text-sm">
                All required checklist items must be completed before signing
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedJobChecklistPage;