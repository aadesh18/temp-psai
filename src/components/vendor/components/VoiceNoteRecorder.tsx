import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Square, Play, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface VoiceNoteRecorderProps {
  onNoteComplete: (transcription: string) => void;
}

const VoiceNoteRecorder: React.FC<VoiceNoteRecorderProps> = ({ onNoteComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: BlobPart[] = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setAudioBlob(blob);
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
      toast.success('Recording started');
    } catch (error) {
      console.error('Error starting recording:', error);
      toast.error('Failed to start recording. Please check microphone permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      
      toast.success('Recording stopped');
    }
  };

  const processVoiceNote = async () => {
    if (!audioBlob) return;
    
    setIsProcessing(true);
    try {
      // Convert blob to base64
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      
      reader.onloadend = async () => {
        const base64Audio = reader.result?.toString().split(',')[1];
        
        if (!base64Audio) {
          throw new Error('Failed to convert audio to base64');
        }
        
        // Send to transcription service
        const { data, error } = await supabase.functions.invoke('transcribe-voice-note', {
          body: { audio: base64Audio }
        });
        
        if (error) throw error;
        
        if (data.text) {
          onNoteComplete(data.text);
          toast.success('Voice note transcribed successfully!');
          setAudioBlob(null);
          setRecordingTime(0);
        } else {
          throw new Error('No transcription received');
        }
      };
    } catch (error) {
      console.error('Error processing voice note:', error);
      toast.error('Failed to transcribe voice note');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const discardRecording = () => {
    setAudioBlob(null);
    setRecordingTime(0);
  };

  return (
    <div className="bg-white/5 rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-white font-medium flex items-center gap-2">
          <Mic className="h-4 w-4" />
          Voice Notes
        </h4>
        {(isRecording || recordingTime > 0) && (
          <span className="text-white/70 text-sm font-mono">{formatTime(recordingTime)}</span>
        )}
      </div>
      
      <div className="flex gap-2">
        {!isRecording && !audioBlob && (
          <Button
            onClick={startRecording}
            size="sm"
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            <Mic className="h-4 w-4 mr-1" />
            Start Recording
          </Button>
        )}
        
        {isRecording && (
          <Button
            onClick={stopRecording}
            size="sm"
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Square className="h-4 w-4 mr-1" />
            Stop Recording
          </Button>
        )}
        
        {audioBlob && !isProcessing && (
          <>
            <Button
              onClick={processVoiceNote}
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Play className="h-4 w-4 mr-1" />
              Transcribe
            </Button>
            <Button
              onClick={discardRecording}
              size="sm"
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Discard
            </Button>
          </>
        )}
        
        {isProcessing && (
          <Button size="sm" disabled>
            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
            Transcribing...
          </Button>
        )}
      </div>
      
      {isRecording && (
        <div className="flex items-center gap-2 text-red-400 text-sm">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
          Recording in progress...
        </div>
      )}
    </div>
  );
};

export default VoiceNoteRecorder;