import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Camera,
  CameraOff,
  Users,
  Circle,
  Share,
  Settings,
  Maximize,
  Volume2,
  PhoneOff,
  MessageSquare
} from 'lucide-react';
import { toast } from 'sonner';

interface VideoStreamSession {
  id: string;
  title: string;
  technician: {
    name: string;
    avatar?: string;
  };
  property: {
    name: string;
    address: string;
  };
  startTime: string;
  participants: number;
  status: 'live' | 'recording' | 'paused';
  quality: 'HD' | '4K' | 'Standard';
}

interface RealTimeVideoStreamingProps {
  jobId?: string;
  propertyId?: string;
  onStreamEnd?: () => void;
}

const RealTimeVideoStreaming: React.FC<RealTimeVideoStreamingProps> = ({
  jobId,
  propertyId,
  onStreamEnd
}) => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [participants, setParticipants] = useState<string[]>(['Property Manager', 'Insurance Adjuster']);
  const [streamQuality, setStreamQuality] = useState<'HD' | '4K' | 'Standard'>('HD');
  const [duration, setDuration] = useState(0);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Mock active streams
  const [activeStreams] = useState<VideoStreamSession[]>([
    {
      id: '1',
      title: 'HVAC Repair - Kitchen Unit Inspection',
      technician: {
        name: 'John Smith',
        avatar: undefined
      },
      property: {
        name: 'Oak Manor Apartments',
        address: '123 Oak St, Unit 4B'
      },
      startTime: new Date(Date.now() - 1800000).toISOString(), // 30 mins ago
      participants: 3,
      status: 'live',
      quality: 'HD'
    },
    {
      id: '2',
      title: 'Plumbing Emergency - Bathroom Leak Assessment',
      technician: {
        name: 'Maria Garcia',
        avatar: undefined
      },
      property: {
        name: 'Sunset Ridge Condos',
        address: '456 Sunset Blvd, Unit 12A'
      },
      startTime: new Date(Date.now() - 900000).toISOString(), // 15 mins ago
      participants: 2,
      status: 'recording',
      quality: '4K'
    }
  ]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStreaming) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isStreaming]);

  const startStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: true
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      streamRef.current = stream;
      setIsStreaming(true);
      setDuration(0);
      toast.success('Live stream started successfully');
    } catch (error) {
      console.error('Error starting stream:', error);
      toast.error('Failed to start live stream - camera access required');
    }
  };

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setIsStreaming(false);
    setIsRecording(false);
    setDuration(0);
    toast.success('Live stream ended');
    onStreamEnd?.();
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    toast.success(isRecording ? 'Recording stopped' : 'Recording started');
  };

  const toggleMute = () => {
    if (streamRef.current) {
      const audioTracks = streamRef.current.getAudioTracks();
      audioTracks.forEach(track => {
        track.enabled = isMuted;
      });
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (streamRef.current) {
      const videoTracks = streamRef.current.getVideoTracks();
      videoTracks.forEach(track => {
        track.enabled = !isVideoEnabled;
      });
      setIsVideoEnabled(!isVideoEnabled);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now().toString(),
        text: newMessage,
        sender: 'You',
        timestamp: new Date().toISOString()
      };
      setChatMessages(prev => [...prev, message]);
      setNewMessage('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Active Streams Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeStreams.map((stream) => (
          <Card key={stream.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white text-lg">{stream.title}</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={stream.status === 'live' ? 'destructive' : 'secondary'}
                    className={stream.status === 'live' ? 'bg-red-600 animate-pulse' : ''}
                  >
                    {stream.status === 'live' ? '🔴 LIVE' : '🔴 REC'}
                  </Badge>
                  <Badge variant="outline" className="border-white/20 text-white">
                    {stream.quality}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="text-white/80">
                  <p><strong>Technician:</strong> {stream.technician.name}</p>
                  <p><strong>Location:</strong> {stream.property.address}</p>
                </div>
                <div className="text-right text-white/60">
                  <p>{formatDuration(Math.floor((Date.now() - new Date(stream.startTime).getTime()) / 1000))}</p>
                  <p className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {stream.participants} viewers
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 border-white/20 text-white hover:bg-white/10">
                  <Video className="h-4 w-4 mr-2" />
                  Join Stream
                </Button>
                <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                  <Share className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Streaming Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <Video className="h-5 w-5" />
              Live Video Streaming
            </CardTitle>
            
            {isStreaming && (
              <div className="flex items-center gap-4">
                <Badge variant="destructive" className="bg-red-600 animate-pulse">
                  🔴 LIVE - {formatDuration(duration)}
                </Badge>
                {isRecording && (
                  <Badge variant="secondary" className="bg-red-800">
                    ⏺ Recording
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Video Stream Area */}
            <div className="lg:col-span-2 space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                {isStreaming ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <Camera className="h-16 w-16 text-white/40 mx-auto mb-4" />
                      <p className="text-white/60 mb-4">Ready to start live streaming</p>
                      <Button 
                        onClick={startStream}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        <Video className="h-4 w-4 mr-2" />
                        Start Live Stream
                      </Button>
                    </div>
                  </div>
                )}

                {/* Stream Controls Overlay */}
                {isStreaming && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md rounded-lg p-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleVideo}
                        className={`h-10 w-10 p-0 ${isVideoEnabled ? 'text-white hover:bg-white/20' : 'text-red-400 bg-red-600/20'}`}
                      >
                        {isVideoEnabled ? <Camera className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />}
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleMute}
                        className={`h-10 w-10 p-0 ${!isMuted ? 'text-white hover:bg-white/20' : 'text-red-400 bg-red-600/20'}`}
                      >
                        {!isMuted ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleRecording}
                        className={`h-10 w-10 p-0 ${isRecording ? 'text-red-400 bg-red-600/20' : 'text-white hover:bg-white/20'}`}
                      >
                        <Circle className="h-4 w-4" />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0 text-white hover:bg-white/20"
                      >
                        <Settings className="h-4 w-4" />
                      </Button>
                      
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={stopStream}
                        className="h-10 w-10 p-0 bg-red-600 hover:bg-red-700"
                      >
                        <PhoneOff className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Stream Quality & Participants */}
              {isStreaming && (
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="border-green-400 text-green-400">
                        {streamQuality}
                      </Badge>
                      <span className="text-white/60 text-sm">Quality</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-400" />
                      <span className="text-white font-medium">{participants.length + 1}</span>
                      <span className="text-white/60 text-sm">viewers</span>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                    <Share className="h-4 w-4 mr-2" />
                    Share Stream
                  </Button>
                </div>
              )}
            </div>

            {/* Chat & Participants Panel */}
            <div className="space-y-4">
              {/* Participants */}
              <Card className="bg-white/5 border-white/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-sm flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Participants ({participants.length + 1})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-green-600/20 rounded">
                    <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white text-xs font-bold">
                      YOU
                    </div>
                    <span className="text-white text-sm">You (Host)</span>
                  </div>
                  {participants.map((participant, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 rounded">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                        {participant.charAt(0)}
                      </div>
                      <span className="text-white/80 text-sm">{participant}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Live Chat */}
              <Card className="bg-white/5 border-white/10 flex-1">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-sm flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Live Chat
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="h-48 overflow-y-auto space-y-2">
                    {chatMessages.length === 0 ? (
                      <div className="text-white/60 text-sm text-center py-8">
                        No messages yet. Start the conversation!
                      </div>
                    ) : (
                      chatMessages.map((message) => (
                        <div key={message.id} className="text-sm">
                          <span className="text-blue-400 font-medium">{message.sender}:</span>
                          <span className="text-white/80 ml-2">{message.text}</span>
                        </div>
                      ))
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-3 py-2 text-sm bg-white/10 border border-white/20 rounded text-white placeholder-white/60 focus:outline-none focus:border-white/40"
                    />
                    <Button size="sm" onClick={sendMessage} className="bg-blue-600 hover:bg-blue-700">
                      Send
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealTimeVideoStreaming;