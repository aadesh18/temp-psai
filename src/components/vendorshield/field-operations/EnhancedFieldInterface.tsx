import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  MapPin, 
  Camera, 
  Mic, 
  MicOff,
  CheckCircle, 
  Clock, 
  Package,
  PenTool,
  Zap,
  AlertTriangle,
  Navigation,
  FileText,
  Eye,
  Brain,
  Wifi,
  WifiOff
} from 'lucide-react';
import { toast } from 'sonner';
import { useFieldOperations } from '@/hooks/useFieldOperations';

interface EnhancedFieldInterfaceProps {
  jobId: string;
  technicianId: string;
  onJobUpdate?: (jobData: any) => void;
}

const EnhancedFieldInterface: React.FC<EnhancedFieldInterfaceProps> = ({
  jobId,
  technicianId,
  onJobUpdate
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isRecording, setIsRecording] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [jobStatus, setJobStatus] = useState('pending');
  const [materials, setMaterials] = useState<any[]>([]);
  const [voiceNotes, setVoiceNotes] = useState<any[]>([]);
  const [aiInsights, setAiInsights] = useState<any[]>([]);
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [arrivalConfirmed, setArrivalConfirmed] = useState(false);
  const [workStarted, setWorkStarted] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  
  const {
    logFieldOperation,
    addMaterialUsage,
    createVoiceNote,
    updateJobStatus,
    loading
  } = useFieldOperations(jobId);

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Get current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
          toast.error('Unable to get location. Some features may be limited.');
        },
        { enableHighAccuracy: true, maximumAge: 60000 }
      );
    }
  }, []);

  const handleArrivalConfirmation = async () => {
    try {
      await logFieldOperation('arrival', {
        location: currentLocation,
        timestamp: new Date().toISOString()
      });
      setArrivalConfirmed(true);
      setJobStatus('arrived');
      toast.success('Arrival confirmed successfully');
    } catch (error) {
      toast.error('Failed to confirm arrival');
    }
  };

  const handleStartWork = async () => {
    try {
      await logFieldOperation('start_work', {
        location: currentLocation,
        timestamp: new Date().toISOString()
      });
      setWorkStarted(true);
      setJobStatus('in_progress');
      await updateJobStatus('in_progress');
      toast.success('Work session started');
    } catch (error) {
      toast.error('Failed to start work session');
    }
  };

  const handleVoiceRecording = async () => {
    if (!isRecording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorderRef.current = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorderRef.current.ondataavailable = (event) => {
          audioChunksRef.current.push(event.data);
        };

        mediaRecorderRef.current.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
          await uploadVoiceNote(audioBlob);
        };

        mediaRecorderRef.current.start();
        setIsRecording(true);
        toast.success('Recording started');
      } catch (error) {
        toast.error('Microphone access denied');
      }
    } else {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      toast.success('Recording saved');
    }
  };

  const uploadVoiceNote = async (audioBlob: Blob) => {
    try {
      // In real implementation, upload to Supabase storage
      const mockAudioUrl = URL.createObjectURL(audioBlob);
      const duration = 30; // Mock duration
      
      await createVoiceNote({
        audio_url: mockAudioUrl,
        duration_seconds: duration,
        note_type: 'general'
      });
      
      const newNote = {
        id: Date.now().toString(),
        audioUrl: mockAudioUrl,
        duration,
        timestamp: new Date(),
        transcript: 'Transcription in progress...'
      };
      
      setVoiceNotes(prev => [...prev, newNote]);
      toast.success('Voice note saved and transcription started');
    } catch (error) {
      toast.error('Failed to save voice note');
    }
  };

  const addMaterial = async (materialData: any) => {
    try {
      await addMaterialUsage({
        material_name: materialData.name,
        quantity_used: materialData.quantity,
        unit_cost: materialData.cost
      });
      
      setMaterials(prev => [...prev, { 
        id: Date.now(), 
        ...materialData, 
        timestamp: new Date() 
      }]);
      toast.success('Material usage logged');
    } catch (error) {
      toast.error('Failed to log material usage');
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header with Status */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-400" />
                Enhanced Field Operations
              </CardTitle>
              <p className="text-white/60 mt-1">AI-powered mobile field experience</p>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge variant={isOnline ? 'default' : 'destructive'} className="gap-1">
                {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                {isOnline ? 'Online' : 'Offline'}
              </Badge>
              
              <Badge 
                variant="outline" 
                className={`border-white/20 ${
                  jobStatus === 'pending' ? 'text-yellow-400 border-yellow-400' :
                  jobStatus === 'arrived' ? 'text-blue-400 border-blue-400' :
                  jobStatus === 'in_progress' ? 'text-green-400 border-green-400' :
                  'text-gray-400 border-gray-400'
                }`}
              >
                {jobStatus.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {!arrivalConfirmed && (
              <Button
                onClick={handleArrivalConfirmation}
                className="bg-blue-600 hover:bg-blue-700 text-white"
                disabled={!currentLocation || loading}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Confirm Arrival
              </Button>
            )}
            
            {arrivalConfirmed && !workStarted && (
              <Button
                onClick={handleStartWork}
                className="bg-green-600 hover:bg-green-700 text-white"
                disabled={loading}
              >
                <Clock className="h-4 w-4 mr-2" />
                Start Work
              </Button>
            )}
            
            <Button
              onClick={handleVoiceRecording}
              variant={isRecording ? 'destructive' : 'outline'}
              className={`border-white/20 ${
                isRecording ? 'bg-red-600 animate-pulse' : 'text-white hover:bg-white/10'
              }`}
            >
              {isRecording ? <MicOff className="h-4 w-4 mr-2" /> : <Mic className="h-4 w-4 mr-2" />}
              {isRecording ? 'Stop Recording' : 'Voice Note'}
            </Button>
            
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => setActiveTab('camera')}
            >
              <Camera className="h-4 w-4 mr-2" />
              Photo Capture
            </Button>
            
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => setActiveTab('materials')}
            >
              <Package className="h-4 w-4 mr-2" />
              Log Materials
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Tabs Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5 bg-white/10 backdrop-blur-md border-white/20 mb-6">
              <TabsTrigger value="overview" className="data-[state=active]:bg-white/20">
                <Eye className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="camera" className="data-[state=active]:bg-white/20">
                <Camera className="h-4 w-4 mr-2" />
                Camera
              </TabsTrigger>
              <TabsTrigger value="materials" className="data-[state=active]:bg-white/20">
                <Package className="h-4 w-4 mr-2" />
                Materials
              </TabsTrigger>
              <TabsTrigger value="voice" className="data-[state=active]:bg-white/20">
                <Mic className="h-4 w-4 mr-2" />
                Voice Notes
              </TabsTrigger>
              <TabsTrigger value="ai" className="data-[state=active]:bg-white/20">
                <Brain className="h-4 w-4 mr-2" />
                AI Insights
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/60 text-sm">Current Location</p>
                        <p className="text-white font-medium">
                          {currentLocation ? 
                            `${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}` : 
                            'Getting location...'
                          }
                        </p>
                      </div>
                      <Navigation className="h-8 w-8 text-blue-400" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/60 text-sm">Materials Logged</p>
                        <p className="text-white font-medium">{materials.length} items</p>
                      </div>
                      <Package className="h-8 w-8 text-green-400" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/60 text-sm">Voice Notes</p>
                        <p className="text-white font-medium">{voiceNotes.length} recordings</p>
                      </div>
                      <Mic className="h-8 w-8 text-purple-400" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Job Progress Timeline */}
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Job Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className={`flex items-center gap-3 p-3 rounded-lg ${
                      arrivalConfirmed ? 'bg-green-600/20' : 'bg-gray-600/20'
                    }`}>
                      <CheckCircle className={`h-5 w-5 ${
                        arrivalConfirmed ? 'text-green-400' : 'text-gray-400'
                      }`} />
                      <span className="text-white">Arrival Confirmed</span>
                      {arrivalConfirmed && (
                        <Badge variant="outline" className="ml-auto border-green-400 text-green-400">
                          Completed
                        </Badge>
                      )}
                    </div>

                    <div className={`flex items-center gap-3 p-3 rounded-lg ${
                      workStarted ? 'bg-green-600/20' : 'bg-gray-600/20'
                    }`}>
                      <Clock className={`h-5 w-5 ${
                        workStarted ? 'text-green-400' : 'text-gray-400'
                      }`} />
                      <span className="text-white">Work Started</span>
                      {workStarted && (
                        <Badge variant="outline" className="ml-auto border-green-400 text-green-400">
                          In Progress
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="camera" className="space-y-4">
              <div className="text-center py-12">
                <Camera className="h-16 w-16 text-white/40 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">AI-Enhanced Photo Capture</h3>
                <p className="text-white/60 mb-6">Intelligent photo documentation with automatic categorization</p>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Camera className="h-4 w-4 mr-2" />
                  Open Camera
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="materials" className="space-y-4">
              <MaterialsTracker 
                materials={materials} 
                onAddMaterial={addMaterial}
                loading={loading}
              />
            </TabsContent>

            <TabsContent value="voice" className="space-y-4">
              <VoiceNotesManager 
                voiceNotes={voiceNotes}
                isRecording={isRecording}
                onStartRecording={handleVoiceRecording}
              />
            </TabsContent>

            <TabsContent value="ai" className="space-y-4">
              <AIInsightsPanel insights={aiInsights} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

// Materials Tracker Component
const MaterialsTracker: React.FC<{
  materials: any[];
  onAddMaterial: (material: any) => void;
  loading: boolean;
}> = ({ materials, onAddMaterial, loading }) => {
  const [newMaterial, setNewMaterial] = useState({ name: '', quantity: '', cost: '' });

  const handleAddMaterial = () => {
    if (newMaterial.name && newMaterial.quantity) {
      onAddMaterial({
        name: newMaterial.name,
        quantity: parseFloat(newMaterial.quantity),
        cost: newMaterial.cost ? parseFloat(newMaterial.cost) : 0
      });
      setNewMaterial({ name: '', quantity: '', cost: '' });
    }
  };

  return (
    <div className="space-y-4">
      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="text-white">Add Material Usage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Material name"
            value={newMaterial.name}
            onChange={(e) => setNewMaterial(prev => ({ ...prev, name: e.target.value }))}
            className="bg-white/10 border-white/20 text-white placeholder-white/60"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Quantity"
              type="number"
              value={newMaterial.quantity}
              onChange={(e) => setNewMaterial(prev => ({ ...prev, quantity: e.target.value }))}
              className="bg-white/10 border-white/20 text-white placeholder-white/60"
            />
            <Input
              placeholder="Unit cost (optional)"
              type="number"
              value={newMaterial.cost}
              onChange={(e) => setNewMaterial(prev => ({ ...prev, cost: e.target.value }))}
              className="bg-white/10 border-white/20 text-white placeholder-white/60"
            />
          </div>
          <Button 
            onClick={handleAddMaterial}
            disabled={loading || !newMaterial.name || !newMaterial.quantity}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            <Package className="h-4 w-4 mr-2" />
            Log Material Usage
          </Button>
        </CardContent>
      </Card>

      {/* Materials List */}
      <div className="space-y-3">
        {materials.map((material) => (
          <Card key={material.id} className="bg-white/5 border-white/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-medium">{material.name}</h4>
                  <p className="text-white/60 text-sm">
                    Quantity: {material.quantity} | Cost: ${material.cost || 'N/A'}
                  </p>
                </div>
                <Badge variant="outline" className="border-white/20 text-white">
                  {new Date(material.timestamp).toLocaleTimeString()}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Voice Notes Manager Component
const VoiceNotesManager: React.FC<{
  voiceNotes: any[];
  isRecording: boolean;
  onStartRecording: () => void;
}> = ({ voiceNotes, isRecording, onStartRecording }) => {
  return (
    <div className="space-y-4">
      <Card className="bg-white/5 border-white/10">
        <CardContent className="p-6 text-center">
          <Button
            onClick={onStartRecording}
            variant={isRecording ? 'destructive' : 'default'}
            size="lg"
            className={`w-full ${
              isRecording ? 'bg-red-600 animate-pulse' : 'bg-purple-600 hover:bg-purple-700'
            }`}
          >
            {isRecording ? <MicOff className="h-6 w-6 mr-3" /> : <Mic className="h-6 w-6 mr-3" />}
            {isRecording ? 'Stop Recording' : 'Start Voice Recording'}
          </Button>
        </CardContent>
      </Card>

      {/* Voice Notes List */}
      <div className="space-y-3">
        {voiceNotes.map((note) => (
          <Card key={note.id} className="bg-white/5 border-white/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Mic className="h-4 w-4 text-purple-400" />
                    <span className="text-white text-sm">
                      {new Date(note.timestamp).toLocaleString()}
                    </span>
                    <Badge variant="outline" className="border-white/20 text-white text-xs">
                      {note.duration}s
                    </Badge>
                  </div>
                  <p className="text-white/80 text-sm">{note.transcript}</p>
                </div>
                <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">
                  <FileText className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

// AI Insights Panel Component
const AIInsightsPanel: React.FC<{ insights: any[] }> = ({ insights }) => {
  return (
    <div className="space-y-4">
      <div className="text-center py-12">
        <Brain className="h-16 w-16 text-white/40 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">AI-Powered Insights</h3>
        <p className="text-white/60 mb-6">Real-time analysis and recommendations</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 text-center">
              <Eye className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <h4 className="text-white font-medium">Photo Analysis</h4>
              <p className="text-white/60 text-sm">AI-powered damage assessment</p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 text-center">
              <AlertTriangle className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
              <h4 className="text-white font-medium">Safety Detection</h4>
              <p className="text-white/60 text-sm">Automatic safety issue identification</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EnhancedFieldInterface;