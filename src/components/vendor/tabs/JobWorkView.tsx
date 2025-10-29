import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Camera, 
  Mic, 
  Play, 
  Pause, 
  Phone, 
  Navigation,
  Upload,
  CheckSquare,
  Clock,
  MapPin,
  AlertTriangle,
  Plus,
  X
} from 'lucide-react';
import { handleNavigate, handleCall } from '@/components/field-tech/utils/navigation';
import { useEnhancedJobChecklist } from '@/hooks/useEnhancedJobChecklist';
import EnhancedJobChecklist from '@/components/vendor/components/EnhancedJobChecklist';

interface JobWorkViewProps {
  job: any;
  onCompleteJob: (jobId: string, sessionData: any) => void;
  onPauseJob: (jobId: string) => void;
  onBackToDashboard: () => void;
}

const JobWorkView: React.FC<JobWorkViewProps> = ({ 
  job, 
  onCompleteJob, 
  onPauseJob, 
  onBackToDashboard 
}) => {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [photos, setPhotos] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const [currentNote, setCurrentNote] = useState('');
  const [materials, setMaterials] = useState<any[]>([]);
  const [newMaterial, setNewMaterial] = useState('');
  const [progressSteps, setProgressSteps] = useState([
    { id: 1, label: 'Assess the problem', completed: false },
    { id: 2, label: 'Gather materials', completed: false },
    { id: 3, label: 'Begin repair work', completed: false },
    { id: 4, label: 'Test solution', completed: false },
    { id: 5, label: 'Clean up work area', completed: false }
  ]);
  const [isRecording, setIsRecording] = useState(false);
  
  // Enhanced checklist with photo capabilities
  const {
    checklist,
    progressStats,
    toggleChecklistItem,
    updateItemNotes,
    onPhotosChange
  } = useEnhancedJobChecklist(job.id);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTakePhoto = async () => {
    try {
      const { PhotoService } = await import('@/services/photoService');
      const photo = await PhotoService.capturePhoto({
        quality: 90,
        correctOrientation: true
      });

      if (!photo) return;

      const result = await PhotoService.uploadPhoto(photo, job.id, undefined, 'general');

      if (result.success && result.photo) {
        const newPhoto = {
          id: result.photo.id,
          url: PhotoService.getPhotoUrl(result.photo.file_path),
          timestamp: result.photo.created_at,
          type: 'progress'
        };
        setPhotos(prev => [...prev, newPhoto]);
      }
    } catch (error) {
      console.error('Error capturing photo:', error);
    }
  };

  const handleAddNote = () => {
    if (currentNote.trim()) {
      const newNote = {
        id: Date.now(),
        content: currentNote,
        timestamp: new Date().toISOString(),
        type: 'text'
      };
      setNotes(prev => [...prev, newNote]);
      setCurrentNote('');
    }
  };

  const handleAddMaterial = () => {
    if (newMaterial.trim()) {
      const material = {
        id: Date.now(),
        name: newMaterial,
        timestamp: new Date().toISOString()
      };
      setMaterials(prev => [...prev, material]);
      setNewMaterial('');
    }
  };

  const toggleProgressStep = (stepId: number) => {
    setProgressSteps(prev => prev.map(step => 
      step.id === stepId ? { ...step, completed: !step.completed } : step
    ));
  };

  const handleCompleteJob = () => {
    const sessionData = {
      timeSpentMinutes: Math.floor(timeElapsed / 60),
      photos,
      notes,
      materialsUsed: materials,
      progressSteps,
      completedAt: new Date().toISOString()
    };
    onCompleteJob(job.id, sessionData);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4 p-4 bg-gradient-to-br from-red-50 to-red-100 min-h-screen overflow-y-auto pb-20">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <Button 
            variant="outline" 
            onClick={onBackToDashboard}
            className="bg-white/90 text-gray-900 border-gray-300 hover:bg-white"
          >
            ← Back to Dashboard
          </Button>
          <Badge className={getPriorityColor(job.priority)} />
        </div>
        
        <h1 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{job.propertyAddress}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>Started at {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      {/* Timer */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardContent className="p-6 text-center">
          <div className="text-4xl font-mono font-bold text-gray-900 mb-4">
            {formatTime(timeElapsed)}
          </div>
          <div className="flex gap-2 justify-center">
            <Button
              onClick={() => setIsRunning(!isRunning)}
              className={isRunning ? "bg-orange-500 hover:bg-orange-600" : "bg-green-500 hover:bg-green-600"}
            >
              {isRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isRunning ? 'Pause' : 'Resume'}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => onPauseJob(job.id)}
              className="bg-white/90 text-gray-900 border-gray-300 hover:bg-white"
            >
              Save & Exit
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        <Button 
          onClick={() => handleNavigate(job.propertyAddress, job.coordinates)}
          className="bg-white/90 text-gray-900 border-white/20 hover:bg-white shadow-sm"
        >
          <Navigation className="h-4 w-4" />
        </Button>
        <Button 
          onClick={() => handleCall(job.tenantPhone)}
          className="bg-white/90 text-gray-900 border-white/20 hover:bg-white shadow-sm"
        >
          <Phone className="h-4 w-4" />
        </Button>
        <Button className="bg-red-600 hover:bg-red-700 text-white">
          <AlertTriangle className="h-4 w-4" />
        </Button>
      </div>

      {/* Enhanced Job Checklist with Photos */}
      <EnhancedJobChecklist
        checklist={checklist}
        maintenanceRequestId={job.id}
        onToggleItem={toggleChecklistItem}
        onUpdateNotes={updateItemNotes}
        onPhotosChange={onPhotosChange}
        progressStats={progressStats}
      />

      {/* Photo Capture */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-900 flex items-center justify-between">
            Photos ({photos.length})
            <Button size="sm" onClick={handleTakePhoto}>
              <Camera className="h-4 w-4 mr-2" />
              Take Photo
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            {photos.map((photo) => (
              <div key={photo.id} className="relative">
                <img 
                  src={photo.url} 
                  alt="Job progress" 
                  className="w-full h-20 object-cover rounded"
                />
                <div className="absolute top-1 right-1 text-xs bg-black/50 text-white px-1 rounded">
                  {new Date(photo.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-900">Notes & Updates</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Textarea
              placeholder="Add a note about your progress..."
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              className="flex-1"
            />
            <div className="flex flex-col gap-2">
              <Button size="sm" onClick={handleAddNote}>
                <Plus className="h-4 w-4" />
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => setIsRecording(!isRecording)}
                className={isRecording ? "bg-red-100 border-red-300" : ""}
              >
                <Mic className={`h-4 w-4 ${isRecording ? 'text-red-600' : ''}`} />
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            {notes.map((note) => (
              <div key={note.id} className="bg-gray-50 p-3 rounded text-sm">
                <p className="text-gray-900">{note.content}</p>
                <p className="text-gray-500 text-xs mt-1">
                  {new Date(note.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Materials Used */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-900">Materials & Parts Used</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              placeholder="Enter material or part used..."
              value={newMaterial}
              onChange={(e) => setNewMaterial(e.target.value)}
              className="flex-1"
            />
            <Button size="sm" onClick={handleAddMaterial}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-2">
            {materials.map((material) => (
              <div key={material.id} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                <span className="text-gray-900">{material.name}</span>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => setMaterials(prev => prev.filter(m => m.id !== material.id))}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Complete Job */}
      <div className="sticky bottom-4">
        <Button 
          onClick={handleCompleteJob}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold"
        >
          Complete Job & Get Signature
        </Button>
      </div>
    </div>
  );
};

export default JobWorkView;