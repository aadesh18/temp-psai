import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Mic, MicOff, Brain, PenTool, Clock, StopCircle, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import JobTimer from './JobTimer';
import AIAssistantPanel from './AIAssistantPanel';
import VoiceNoteRecorder from './VoiceNoteRecorder';

interface JobNotesPageProps {
  job: any;
  jobTimer: any;
  formatTime: (seconds: number) => string;
  onBack: () => void;
  onStopJob: () => void;
}

const JobNotesPage: React.FC<JobNotesPageProps> = ({
  job,
  jobTimer,
  formatTime,
  onBack,
  onStopJob
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [jobNotes, setJobNotes] = useState('');
  const [aiSummary, setAiSummary] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceNotes, setVoiceNotes] = useState<string[]>([]);

  // Generate AI summary on component mount
  useEffect(() => {
    generateAISummary();
  }, []);

  const generateAISummary = async () => {
    setIsGeneratingAI(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-job-summary', {
        body: {
          job: job,
          elapsedTime: jobTimer.elapsedSeconds,
          jobType: job.category || 'maintenance'
        }
      });

      if (error) throw error;
      setAiSummary(data.summary);
      toast.success('AI summary generated!');
    } catch (error) {
      console.error('Error generating AI summary:', error);
      toast.error('Failed to generate AI summary');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleVoiceNoteComplete = (transcription: string) => {
    setVoiceNotes(prev => [...prev, transcription]);
    setJobNotes(prev => prev + (prev ? '\n\n' : '') + `[Voice Note]: ${transcription}`);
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

  const handleStopJob = async () => {
    if (!hasSignature) {
      toast.error('Digital signature is required to complete job');
      return;
    }

    if (!jobNotes.trim() && !aiSummary.trim()) {
      toast.error('Please add job notes or approve AI summary');
      return;
    }

    setIsSubmitting(true);

    try {
      const signatureData = canvasRef.current?.toDataURL() || '';
      const finalNotes = `${jobNotes}\n\n--- AI Summary ---\n${aiSummary}`;

      // Complete job workflow
      const { data, error } = await supabase.functions.invoke('complete-job-workflow', {
        body: {
          jobId: job.id,
          notes: finalNotes,
          signature: signatureData,
          elapsedTime: jobTimer.elapsedSeconds,
          voiceNotes: voiceNotes
        }
      });

      if (error) throw error;

      toast.success('Job completed successfully!');
      onStopJob();
    } catch (error) {
      console.error('Error completing job:', error);
      toast.error('Failed to complete job. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-red-600 via-black to-red-900">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 flex flex-col h-full">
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
            <h1 className="text-white font-semibold">Job Notes & Completion</h1>
            <p className="text-white/70 text-sm">{job?.propertyName}</p>
          </div>
          <div className="w-10" />
        </div>

        {/* Timer Display */}
        <div className="p-4 bg-black/10 backdrop-blur-sm border-b border-white/10">
          <div className="flex items-center justify-center">
            <div className="bg-white/10 rounded-lg p-3 flex items-center gap-3">
              <Clock className="h-5 w-5 text-white" />
              <span className="text-white font-mono text-lg">
                {formatTime(jobTimer.elapsedSeconds)}
              </span>
              <span className="text-white/70 text-sm">Total Time</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* AI Assistant Panel */}
          <AIAssistantPanel
            summary={aiSummary}
            isGenerating={isGeneratingAI}
            onRegenerate={generateAISummary}
            onEdit={setAiSummary}
          />

          {/* Manual Notes Section */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <PenTool className="h-5 w-5" />
                Additional Job Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Add any additional notes about the work performed, issues encountered, or recommendations..."
                value={jobNotes}
                onChange={(e) => setJobNotes(e.target.value)}
                className="bg-white/5 border-white/20 text-white placeholder-white/50 min-h-[120px]"
              />
              
              {/* Voice Note Recorder */}
              <VoiceNoteRecorder onNoteComplete={handleVoiceNoteComplete} />
              
              {voiceNotes.length > 0 && (
                <div className="space-y-2">
                  <p className="text-white/70 text-sm">Voice Notes:</p>
                  {voiceNotes.map((note, index) => (
                    <div key={index} className="bg-white/5 rounded p-2">
                      <p className="text-white/80 text-sm">{note}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Digital Signature */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <PenTool className="h-5 w-5" />
                Final Sign-off
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <p className="text-white/90 text-sm mb-3">
                  I certify that I have completed all work as described, followed all safety protocols, 
                  and left the work area in proper condition.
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
              
              <div className="flex gap-2 justify-between items-center">
                <Button
                  onClick={clearSignature}
                  variant="outline"
                  size="sm"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  Clear Signature
                </Button>
                <p className="text-white/70 text-sm">Technician: John Smith</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-black/20 backdrop-blur-sm border-t border-white/10 space-y-3">
          <Button
            onClick={handleStopJob}
            disabled={!hasSignature || isSubmitting}
            className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-semibold disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Completing Job...
              </>
            ) : (
              <>
                <StopCircle className="h-4 w-4 mr-2" />
                Stop Job & Return Home
              </>
            )}
          </Button>
          
          <p className="text-white/70 text-xs text-center">
            This will complete the job and send notifications to dispatch and property management
          </p>
        </div>
      </div>
    </div>
  );
};

export default JobNotesPage;