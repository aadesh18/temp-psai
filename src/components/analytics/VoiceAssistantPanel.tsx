import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Mic, 
  MicOff,
  Volume2,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Headphones,
  Settings,
  Play,
  Pause
} from 'lucide-react';

const VoiceAssistantPanel: React.FC = () => {
  const [voiceCommands, setVoiceCommands] = useState<any[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock voice command data
    const mockCommands = [
      {
        id: '1',
        command_text: 'Create work order for heating unit repair',
        intent: 'create_work_order',
        entities: { equipment: 'heating_unit', action: 'repair' },
        confidence_score: 0.95,
        response_text: 'Work order WO-2024-0156 created for heating unit repair',
        action_taken: 'work_order_created',
        success: true,
        processing_time_ms: 1200,
        created_at: new Date(Date.now() - 300000)
      },
      {
        id: '2',
        command_text: 'Show me urgent maintenance requests',
        intent: 'query_requests',
        entities: { priority: 'urgent', type: 'maintenance' },
        confidence_score: 0.88,
        response_text: 'Found 3 urgent maintenance requests. Would you like me to list them?',
        action_taken: 'data_query',
        success: true,
        processing_time_ms: 800,
        created_at: new Date(Date.now() - 600000)
      },
      {
        id: '3',
        command_text: 'Schedule maintenance for next Tuesday',
        intent: 'schedule_maintenance',
        entities: { date: 'next_tuesday', action: 'schedule' },
        confidence_score: 0.72,
        response_text: 'I need more information. Which equipment needs maintenance?',
        action_taken: 'clarification_request',
        success: false,
        processing_time_ms: 950,
        created_at: new Date(Date.now() - 900000)
      },
      {
        id: '4',
        command_text: 'What\'s the status of work order 0145',
        intent: 'status_inquiry',
        entities: { work_order: 'WO-2024-0145' },
        confidence_score: 0.91,
        response_text: 'Work order WO-2024-0145 is in progress. Technician John Smith is assigned and estimated completion is today at 3 PM.',
        action_taken: 'status_provided',
        success: true,
        processing_time_ms: 650,
        created_at: new Date(Date.now() - 1200000)
      }
    ];

    setVoiceCommands(mockCommands);
    setLoading(false);
  }, []);

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case 'create_work_order': return 'border-blue-400 text-blue-400';
      case 'query_requests': return 'border-green-400 text-green-400';
      case 'schedule_maintenance': return 'border-purple-400 text-purple-400';
      case 'status_inquiry': return 'border-yellow-400 text-yellow-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 0.9) return 'text-green-400';
    if (score >= 0.8) return 'text-yellow-400';
    return 'text-red-400';
  };

  const summaryStats = {
    totalCommands: voiceCommands.length,
    successfulCommands: voiceCommands.filter(c => c.success).length,
    avgConfidence: voiceCommands.reduce((sum, c) => sum + c.confidence_score, 0) / voiceCommands.length,
    avgProcessingTime: voiceCommands.reduce((sum, c) => sum + c.processing_time_ms, 0) / voiceCommands.length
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
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Voice Control Panel */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white text-lg font-semibold">Voice Assistant Control</h3>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-green-400 text-green-400">
                Active
              </Badge>
            </div>
          </div>

          <div className="flex items-center justify-center mb-6">
            <Button
              size="lg"
              onClick={() => setIsListening(!isListening)}
              className={`w-32 h-32 rounded-full ${
                isListening 
                  ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                  : 'bg-purple-600 hover:bg-purple-700'
              }`}
            >
              {isListening ? (
                <MicOff className="h-12 w-12" />
              ) : (
                <Mic className="h-12 w-12" />
              )}
            </Button>
          </div>

          <p className="text-center text-white/80 mb-4">
            {isListening ? 'Listening... Speak your command' : 'Tap to start voice command'}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-white/60 text-sm">Total Commands</p>
              <p className="text-white font-semibold text-lg">{summaryStats.totalCommands}</p>
            </div>
            <div className="text-center">
              <p className="text-white/60 text-sm">Success Rate</p>
              <p className="text-green-400 font-semibold text-lg">
                {Math.round((summaryStats.successfulCommands / summaryStats.totalCommands) * 100)}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-white/60 text-sm">Avg Confidence</p>
              <p className={`font-semibold text-lg ${getConfidenceColor(summaryStats.avgConfidence)}`}>
                {Math.round(summaryStats.avgConfidence * 100)}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-white/60 text-sm">Processing Time</p>
              <p className="text-blue-400 font-semibold text-lg">
                {Math.round(summaryStats.avgProcessingTime)}ms
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Commands */}
      <div className="flex justify-between items-center">
        <h3 className="text-white text-lg font-semibold">Recent Voice Commands</h3>
        <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
          <Settings className="h-4 w-4 mr-2" />
          Configure
        </Button>
      </div>

      {/* Commands List */}
      <div className="space-y-4">
        {voiceCommands.map((command) => (
          <Card key={command.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium mb-1">"{command.command_text}"</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getIntentColor(command.intent)}>
                        {command.intent.replace('_', ' ')}
                      </Badge>
                      <Badge variant="outline" className={command.success ? 'border-green-400 text-green-400' : 'border-red-400 text-red-400'}>
                        {command.success ? 'Success' : 'Failed'}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-white/60 text-sm">Confidence</p>
                  <p className={`font-semibold ${getConfidenceColor(command.confidence_score)}`}>
                    {Math.round(command.confidence_score * 100)}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Volume2 className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Response</span>
                  </div>
                  <p className="text-white text-sm">{command.response_text}</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Processing Info</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/60">Time:</span>
                      <span className="text-white">{command.processing_time_ms}ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Action:</span>
                      <span className="text-white">{command.action_taken.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Entities */}
              {Object.keys(command.entities).length > 0 && (
                <div className="mb-4">
                  <h5 className="text-white/80 font-medium mb-2">Extracted Entities</h5>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(command.entities).map(([key, value]) => (
                      <Badge key={key} variant="outline" className="border-purple-400 text-purple-400 text-xs">
                        {key}: {String(value)}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <p className="text-white/60 text-sm">
                  {command.created_at.toLocaleString()}
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    <Play className="h-3 w-3 mr-1" />
                    Replay
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VoiceAssistantPanel;