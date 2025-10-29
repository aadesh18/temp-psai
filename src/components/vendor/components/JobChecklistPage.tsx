import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  ArrowLeft, 
  CheckCircle, 
  Circle, 
  Camera,
  Clock,
  AlertTriangle,
  FileText,
  PenTool,
  Send,
  MapPin,
  User
} from 'lucide-react';
import { toast } from 'sonner';

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: 'safety' | 'quality' | 'documentation' | 'cleanup';
  isRequired: boolean;
  isCompleted: boolean;
  requiresPhoto: boolean;
  photoUrl?: string;
  completedAt?: string;
  notes?: string;
}

interface JobChecklistPageProps {
  job: any;
  onBack: () => void;
  onComplete: () => void;
}

const JobChecklistPage: React.FC<JobChecklistPageProps> = ({ job, onBack, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [completionNotes, setCompletionNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // AI-generated checklist based on job type (this would come from an AI service)
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    {
      id: '1',
      title: 'Safety Equipment Check',
      description: 'Verify all safety equipment is present and functional before starting work',
      category: 'safety',
      isRequired: true,
      isCompleted: false,
      requiresPhoto: false
    },
    {
      id: '2', 
      title: 'Water Shutoff Verification',
      description: 'Locate and test main water shutoff valve before beginning repairs',
      category: 'safety',
      isRequired: true,
      isCompleted: false,
      requiresPhoto: true
    },
    {
      id: '3',
      title: 'Damage Assessment Documentation',
      description: 'Photograph all damaged areas before repairs begin',
      category: 'documentation',
      isRequired: true,
      isCompleted: false,
      requiresPhoto: true
    },
    {
      id: '4',
      title: 'Pipe Leak Repair',
      description: 'Replace damaged pipe section and fittings',
      category: 'quality',
      isRequired: true,
      isCompleted: false,
      requiresPhoto: true
    },
    {
      id: '5',
      title: 'Pressure Test',
      description: 'Test water pressure and check for additional leaks',
      category: 'quality',
      isRequired: true,
      isCompleted: false,
      requiresPhoto: false
    },
    {
      id: '6',
      title: 'Area Cleanup',
      description: 'Clean work area and dispose of materials properly',
      category: 'cleanup',
      isRequired: true,
      isCompleted: false,
      requiresPhoto: true
    },
    {
      id: '7',
      title: 'Final Documentation',
      description: 'Photograph completed work and restored area',
      category: 'documentation',
      isRequired: true,
      isCompleted: false,
      requiresPhoto: true
    }
  ]);

  const completedCount = checklist.filter(item => item.isCompleted).length;
  const totalCount = checklist.length;
  const requiredItems = checklist.filter(item => item.isRequired && !item.isCompleted);
  const allRequiredCompleted = requiredItems.length === 0;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'safety': return 'bg-red-100 text-red-800 border-red-200';
      case 'quality': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'documentation': return 'bg-green-100 text-green-800 border-green-200';
      case 'cleanup': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleItemToggle = (itemId: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === itemId 
        ? { 
            ...item, 
            isCompleted: !item.isCompleted,
            completedAt: !item.isCompleted ? new Date().toISOString() : undefined
          }
        : item
    ));
  };

  const handlePhotoCapture = (itemId: string) => {
    // Simulate photo capture - in real app would use camera API
    const mockPhotoUrl = `/mock-photo-${itemId}.jpg`;
    setChecklist(prev => prev.map(item => 
      item.id === itemId ? { ...item, photoUrl: mockPhotoUrl } : item
    ));
    toast.success('Photo captured successfully');
  };

  const handleNotesUpdate = (itemId: string, notes: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === itemId ? { ...item, notes } : item
    ));
  };

  // Signature canvas handling
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSignature(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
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

    setIsSubmitting(true);

    try {
      // In real app, this would save to database and send notifications
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      
      toast.success('Job checklist completed and submitted successfully!');
      onComplete();
    } catch (error) {
      toast.error('Failed to submit checklist. Please try again.');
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
            <h1 className="text-white font-semibold">Job Checklist</h1>
            <p className="text-white/70 text-sm">{progressPercentage}% Complete</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-600 text-white">
              {completedCount}/{totalCount}
            </Badge>
          </div>
        </div>

        {/* Job Info */}
        <div className="p-4 bg-black/10 backdrop-blur-sm border-b border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="h-4 w-4 text-red-400" />
            <span className="text-white font-medium">{job?.propertyName}</span>
          </div>
          <p className="text-white/80 text-sm">{job?.title}</p>
          <div className="mt-2 bg-white/5 rounded-lg p-2">
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {checklist.map((item, index) => (
            <Card key={item.id} className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleItemToggle(item.id)}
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
                      <div className="mb-3">
                        <Button
                          onClick={() => handlePhotoCapture(item.id)}
                          variant="outline"
                          size="sm"
                          className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          {item.photoUrl ? 'Photo Captured ✓' : 'Capture Photo'}
                        </Button>
                      </div>
                    )}
                    
                    <Textarea
                      placeholder="Add notes (optional)..."
                      value={item.notes || ''}
                      onChange={(e) => handleNotesUpdate(item.id, e.target.value)}
                      className="bg-white/5 border-white/20 text-white placeholder-white/50 text-sm"
                      rows={2}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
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
                  <p className="text-white/70 text-xs">
                    Please sign below to complete the job checklist.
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
                Complete {requiredItems.length} more required items
              </p>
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

export default JobChecklistPage;