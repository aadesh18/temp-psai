import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Video, VideoOff, Mic, MicOff, PhoneOff, Users, AlertCircle } from 'lucide-react';

interface VideoVerificationCallProps {
  sessionId: string;
  userRole: 'tenant' | 'technician' | 'manager';
  onCallEnd?: () => void;
}

export const VideoVerificationCall = ({ sessionId, userRole, onCallEnd }: VideoVerificationCallProps) => {
  const { toast } = useToast();
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [participants, setParticipants] = useState<string[]>([userRole]);
  const [callDuration, setCallDuration] = useState(0);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const callStartTimeRef = useRef<number>(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration(Math.floor((Date.now() - callStartTimeRef.current) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  const startCall = async () => {
    try {
      // Request camera and microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: true
      });

      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Initialize WebRTC peer connection
      const configuration = {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' }
        ]
      };
      
      peerConnectionRef.current = new RTCPeerConnection(configuration);

      // Add local stream to peer connection
      stream.getTracks().forEach(track => {
        peerConnectionRef.current?.addTrack(track, stream);
      });

      // Handle remote stream
      peerConnectionRef.current.ontrack = (event) => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };

      setIsCallActive(true);
      callStartTimeRef.current = Date.now();

      // Log call start in database
      await supabase.from('biometric_verifications').insert({
        session_id: sessionId,
        verification_method: 'live_photo',
        verification_result: false,
        verification_metadata: {
          call_started: new Date().toISOString(),
          participant_role: userRole
        }
      });

      toast({
        title: "Call Started",
        description: "Video verification call is now active",
      });
    } catch (error) {
      console.error('Error starting call:', error);
      toast({
        title: "Call Failed",
        description: "Unable to access camera/microphone",
        variant: "destructive",
      });
    }
  };

  const endCall = async () => {
    // Stop all tracks
    localStreamRef.current?.getTracks().forEach(track => track.stop());
    peerConnectionRef.current?.close();

    // Stop recording if active
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }

    // Log call end
    await supabase.from('biometric_verifications').insert({
      session_id: sessionId,
      verification_method: 'live_photo',
      verification_result: true,
      verification_metadata: {
        call_ended: new Date().toISOString(),
        duration_seconds: callDuration,
        participant_role: userRole,
        recording_saved: isRecording
      }
    });

    setIsCallActive(false);
    setCallDuration(0);
    
    toast({
      title: "Call Ended",
      description: `Call duration: ${Math.floor(callDuration / 60)}m ${callDuration % 60}s`,
    });

    onCallEnd?.();
  };

  const toggleMute = () => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
  };

  const toggleVideo = () => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoOff(!videoTrack.enabled);
      }
    }
  };

  const startRecording = async () => {
    if (!localStreamRef.current) return;

    try {
      const mediaRecorder = new MediaRecorder(localStreamRef.current, {
        mimeType: 'video/webm;codecs=vp8,opus'
      });

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const fileName = `verification-${sessionId}-${Date.now()}.webm`;
        
        // Upload to Supabase Storage
        const { error } = await supabase.storage
          .from('job-photos')
          .upload(`verification-recordings/${fileName}`, blob);

        if (error) {
          console.error('Upload error:', error);
          toast({
            title: "Recording Error",
            description: "Failed to save recording",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Recording Saved",
            description: "Verification call has been recorded for audit",
          });
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);

      toast({
        title: "Recording Started",
        description: "This call is now being recorded for security",
      });
    } catch (error) {
      console.error('Recording error:', error);
      toast({
        title: "Recording Failed",
        description: "Unable to start recording",
        variant: "destructive",
      });
    }
  };

  const requestManagerJoin = async () => {
    await supabase.from('security_session_overrides').insert({
      session_id: sessionId,
      override_type: 'manual_approval',
      reason: 'Manager requested to join video verification',
      metadata: {
        requested_by: userRole,
        requested_at: new Date().toISOString()
      }
    });

    toast({
      title: "Manager Requested",
      description: "Property manager has been notified to join the call",
    });
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isCallActive) {
    return (
      <Card className="p-6">
        <div className="text-center space-y-4">
          <Video className="w-16 h-16 mx-auto text-primary" />
          <h3 className="text-xl font-semibold">Video Verification</h3>
          <p className="text-muted-foreground">
            Start a live video call to verify the technician's identity
          </p>
          <Button onClick={startCall} size="lg" className="w-full">
            <Video className="mr-2 h-5 w-5" />
            Start Video Call
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <div className="space-y-4">
        {/* Call Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="destructive" className="animate-pulse">
              LIVE
            </Badge>
            <span className="text-sm font-medium">{formatDuration(callDuration)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span className="text-sm">{participants.length} participant(s)</span>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Local Video */}
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
              You ({userRole})
            </div>
            {isVideoOff && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                <VideoOff className="w-12 h-12 text-gray-400" />
              </div>
            )}
          </div>

          {/* Remote Video */}
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
              Remote participant
            </div>
          </div>
        </div>

        {/* Call Controls */}
        <div className="flex items-center justify-center gap-3">
          <Button
            variant={isMuted ? "destructive" : "secondary"}
            size="icon"
            onClick={toggleMute}
          >
            {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>

          <Button
            variant={isVideoOff ? "destructive" : "secondary"}
            size="icon"
            onClick={toggleVideo}
          >
            {isVideoOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
          </Button>

          {userRole === 'manager' && (
            <Button
              variant={isRecording ? "destructive" : "secondary"}
              onClick={startRecording}
              disabled={isRecording}
            >
              {isRecording ? "Recording..." : "Start Recording"}
            </Button>
          )}

          {userRole !== 'manager' && (
            <Button variant="secondary" onClick={requestManagerJoin}>
              <Users className="mr-2 h-4 w-4" />
              Request Manager
            </Button>
          )}

          <Button variant="destructive" size="icon" onClick={endCall}>
            <PhoneOff className="h-5 w-5" />
          </Button>
        </div>

        {/* Security Notice */}
        {isRecording && (
          <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <p className="text-sm text-red-500">
              This call is being recorded for security and audit purposes
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};
