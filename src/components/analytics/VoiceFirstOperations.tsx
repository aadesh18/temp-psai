import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Mic, 
  MicOff, 
  Volume2,
  MessageSquare,
  Settings,
  CheckCircle,
  AlertTriangle,
  PlayCircle,
  PauseCircle
} from 'lucide-react';

const VoiceFirstOperations: React.FC = () => {
  const [voiceSessions, setVoiceSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    // Mock voice command session data
    const mockSessions = [
      {
        id: '1',
        technician_id: 'tech-001',
        session_type: 'field_operations',
        transcript: 'Update job status to completed. Equipment HVAC-001 filters replaced. All systems operational. Customer satisfied.',
        recognized_commands: [
          { command: 'update_status', parameters: { status: 'completed' }, confidence: 0.95 },
          { command: 'equipment_update', parameters: { id: 'HVAC-001', action: 'filter_replacement' }, confidence: 0.92 },
          { command: 'system_check', parameters: { result: 'operational' }, confidence: 0.89 }
        ],
        executed_actions: [
          { action: 'status_updated', success: true, timestamp: '2024-01-07T14:30:00Z' },
          { action: 'equipment_logged', success: true, timestamp: '2024-01-07T14:30:15Z' },
          { action: 'customer_feedback_recorded', success: true, timestamp: '2024-01-07T14:30:30Z' }
        ],
        voice_recognition_confidence: 0.94,
        command_processing_confidence: 0.91,
        session_duration_seconds: 45,
        background_noise_level: 'low',
        hands_free_mode: true,
        session_status: 'completed',
        feedback_rating: 5,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        technician_id: 'tech-002',
        session_type: 'status_update',
        transcript: 'Currently at property 123 Main Street. Electrical inspection in progress. Identified faulty breaker in panel A. Requesting emergency electrical parts.',
        recognized_commands: [
          { command: 'location_update', parameters: { address: '123 Main Street' }, confidence: 0.97 },
          { command: 'task_status', parameters: { task: 'electrical_inspection', status: 'in_progress' }, confidence: 0.93 },
          { command: 'issue_report', parameters: { issue: 'faulty_breaker', location: 'panel_A' }, confidence: 0.88 },
          { command: 'parts_request', parameters: { urgency: 'emergency', type: 'electrical' }, confidence: 0.90 }
        ],
        executed_actions: [
          { action: 'location_tracked', success: true, timestamp: '2024-01-07T13:15:00Z' },
          { action: 'status_updated', success: true, timestamp: '2024-01-07T13:15:10Z' },
          { action: 'issue_logged', success: true, timestamp: '2024-01-07T13:15:20Z' },
          { action: 'parts_ordered', success: true, timestamp: '2024-01-07T13:15:35Z' }
        ],
        voice_recognition_confidence: 0.92,
        command_processing_confidence: 0.89,
        session_duration_seconds: 62,
        background_noise_level: 'medium',
        hands_free_mode: true,
        session_status: 'completed',
        feedback_rating: 4,
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        technician_id: 'tech-003',
        session_type: 'documentation',
        transcript: 'Documenting plumbing repair. Replaced main water line section. Used copper pipe 3/4 inch diameter 10 feet. Labor time 4 hours. Parts cost 250 dollars.',
        recognized_commands: [
          { command: 'document_repair', parameters: { type: 'plumbing', item: 'main_water_line' }, confidence: 0.96 },
          { command: 'parts_used', parameters: { material: 'copper_pipe', size: '3/4_inch', length: '10_feet' }, confidence: 0.91 },
          { command: 'time_log', parameters: { duration: '4_hours' }, confidence: 0.94 },
          { command: 'cost_entry', parameters: { amount: '250', category: 'parts' }, confidence: 0.93 }
        ],
        executed_actions: [
          { action: 'repair_documented', success: true, timestamp: '2024-01-07T11:45:00Z' },
          { action: 'inventory_updated', success: true, timestamp: '2024-01-07T11:45:15Z' },
          { action: 'time_logged', success: true, timestamp: '2024-01-07T11:45:25Z' },
          { action: 'cost_recorded', success: true, timestamp: '2024-01-07T11:45:40Z' }
        ],
        voice_recognition_confidence: 0.95,
        command_processing_confidence: 0.92,
        session_duration_seconds: 78,
        background_noise_level: 'low',
        hands_free_mode: true,
        session_status: 'completed',
        feedback_rating: 5,
        created_at: new Date().toISOString()
      }
    ];

    setVoiceSessions(mockSessions);
    setLoading(false);
  }, []);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-400';
    if (confidence >= 0.8) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getNoiseColor = (level: string) => {
    switch (level) {
      case 'low': return 'border-green-400 text-green-400';
      case 'medium': return 'border-yellow-400 text-yellow-400';
      default: return 'border-red-400 text-red-400';
    }
  };

  const summaryStats = {
    totalSessions: voiceSessions.length,
    avgRecognitionAccuracy: voiceSessions.reduce((acc, s) => acc + s.voice_recognition_confidence, 0) / voiceSessions.length,
    avgProcessingAccuracy: voiceSessions.reduce((acc, s) => acc + s.command_processing_confidence, 0) / voiceSessions.length,
    avgSessionLength: voiceSessions.reduce((acc, s) => acc + s.session_duration_seconds, 0) / voiceSessions.length
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-white/20 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
                <div className="h-20 bg-white/20 rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Mic className="h-5 w-5 text-orange-400" />
              <div>
                <p className="text-white/60 text-sm">Voice Sessions</p>
                <p className="text-white font-semibold">{summaryStats.totalSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Recognition Rate</p>
                <p className="text-white font-semibold">{(summaryStats.avgRecognitionAccuracy * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white/60 text-sm">Processing Rate</p>
                <p className="text-white font-semibold">{(summaryStats.avgProcessingAccuracy * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Duration</p>
                <p className="text-white font-semibold">{summaryStats.avgSessionLength.toFixed(0)}s</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Voice Control Panel */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full ${isRecording ? 'bg-red-600' : 'bg-white/10'}`}>
                {isRecording ? <Mic className="h-6 w-6 text-white" /> : <MicOff className="h-6 w-6 text-white/60" />}
              </div>
              <div>
                <h3 className="text-white font-medium">Voice Command Center</h3>
                <p className="text-white/60 text-sm">
                  {isRecording ? 'Listening for voice commands...' : 'Ready to start voice session'}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => setIsRecording(!isRecording)}
              >
                {isRecording ? <PauseCircle className="h-4 w-4 mr-2" /> : <PlayCircle className="h-4 w-4 mr-2" />}
                {isRecording ? 'Stop Recording' : 'Start Recording'}
              </Button>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Settings className="h-4 w-4 mr-2" />
                Voice Settings
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voice Command Sessions */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Recent Voice Command Sessions</h3>
          <Button className="bg-orange-600 hover:bg-orange-700">
            <Mic className="h-4 w-4 mr-2" />
            View All Sessions
          </Button>
        </div>

        {voiceSessions.map((session) => (
          <Card key={session.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Mic className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium capitalize">
                      {session.session_type.replace('_', ' ')} Session
                    </h4>
                    <p className="text-white/70 text-sm">
                      Duration: {session.session_duration_seconds}s | Hands-free: {session.hands_free_mode ? 'Yes' : 'No'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getNoiseColor(session.background_noise_level)}>
                    {session.background_noise_level} noise
                  </Badge>
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    {session.session_status}
                  </Badge>
                </div>
              </div>

              {/* Transcript */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">Voice Transcript</h5>
                <div className="p-3 bg-white/5 rounded-lg">
                  <p className="text-white text-sm italic">"{session.transcript}"</p>
                </div>
              </div>

              {/* Recognition Confidence */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/80 text-sm">Voice Recognition</span>
                    <span className={`font-semibold ${getConfidenceColor(session.voice_recognition_confidence)}`}>
                      {(session.voice_recognition_confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Progress value={session.voice_recognition_confidence * 100} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/80 text-sm">Command Processing</span>
                    <span className={`font-semibold ${getConfidenceColor(session.command_processing_confidence)}`}>
                      {(session.command_processing_confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Progress value={session.command_processing_confidence * 100} className="h-2" />
                </div>
              </div>

              {/* Recognized Commands */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-3">Recognized Commands</h5>
                <div className="space-y-2">
                  {session.recognized_commands.map((command: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Volume2 className="h-4 w-4 text-blue-400" />
                        <div>
                          <span className="text-white capitalize">{command.command.replace('_', ' ')}</span>
                          <p className="text-white/60 text-sm">
                            {Object.entries(command.parameters).map(([key, value]) => 
                              `${key}: ${String(value)}`
                            ).join(', ')}
                          </p>
                        </div>
                      </div>
                      <span className={`text-sm ${getConfidenceColor(command.confidence)}`}>
                        {(command.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Executed Actions */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-3">Executed Actions</h5>
                <div className="space-y-2">
                  {session.executed_actions.map((action: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded-lg border border-green-400/20">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <div>
                          <span className="text-white capitalize">{action.action.replace('_', ' ')}</span>
                          <p className="text-white/60 text-sm">
                            {new Date(action.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="border-green-400 text-green-400">
                        {action.success ? 'Success' : 'Failed'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Volume2 className="h-4 w-4 mr-2" />
                  Play Audio
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Export Transcript
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VoiceFirstOperations;