import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Eye, 
  Camera,
  Users,
  Clock,
  Star,
  Play,
  Video,
  Headphones,
  Settings,
  Monitor,
  Smartphone,
  CheckCircle,
  AlertTriangle,
  Plus
} from 'lucide-react';

const ARTroubleshootingHub: React.FC = () => {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock AR troubleshooting session data
    const mockSessions = [
      {
        id: '1',
        session_type: 'ar_guidance',
        technician_name: 'Mike Rodriguez',
        expert_name: 'Sarah Chen',
        equipment_type: 'HVAC System',
        problem_description: 'Compressor unit not starting, suspected electrical issue',
        status: 'completed',
        success_rating: 5,
        duration_minutes: 23,
        started_at: new Date(Date.now() - 3600000),
        ended_at: new Date(Date.now() - 2220000),
        instruction_steps: [
          'Check electrical connections',
          'Test capacitor voltage',
          'Inspect control board',
          'Replace faulty capacitor'
        ]
      },
      {
        id: '2',
        session_type: 'remote_assistance',
        technician_name: 'James Wilson',
        expert_name: 'Dr. Robert Kim',
        equipment_type: 'Electrical Panel',
        problem_description: 'Circuit breaker tripping repeatedly, need expert guidance',
        status: 'active',
        duration_minutes: 15,
        started_at: new Date(Date.now() - 900000),
        instruction_steps: [
          'Visual inspection of panel',
          'Load analysis',
          'Wire condition check'
        ]
      },
      {
        id: '3',
        session_type: 'vr_training',
        technician_name: 'Training Session #47',
        expert_name: 'VR Training Module',
        equipment_type: 'Boiler System',
        problem_description: 'Maintenance procedure training - pressure relief valve replacement',
        status: 'completed',
        success_rating: 4,
        duration_minutes: 35,
        started_at: new Date(Date.now() - 7200000),
        ended_at: new Date(Date.now() - 5100000),
        instruction_steps: [
          'Safety lockout procedures',
          'Pressure system isolation',
          'Valve removal technique',
          'New valve installation',
          'System testing'
        ]
      }
    ];

    setSessions(mockSessions);
    setLoading(false);
  }, []);

  const getSessionTypeIcon = (type: string) => {
    switch (type) {
      case 'ar_guidance': return <Eye className="h-5 w-5" />;
      case 'remote_assistance': return <Video className="h-5 w-5" />;
      case 'vr_training': return <Monitor className="h-5 w-5" />;
      default: return <Camera className="h-5 w-5" />;
    }
  };

  const getSessionTypeColor = (type: string) => {
    switch (type) {
      case 'ar_guidance': return 'border-cyan-400 text-cyan-400';
      case 'remote_assistance': return 'border-blue-400 text-blue-400';
      case 'vr_training': return 'border-purple-400 text-purple-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'border-green-400 text-green-400';
      case 'completed': return 'border-blue-400 text-blue-400';
      case 'failed': return 'border-red-400 text-red-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}`}
      />
    ));
  };

  const summaryStats = {
    totalSessions: sessions.length,
    activeSessions: sessions.filter(s => s.status === 'active').length,
    completedSessions: sessions.filter(s => s.status === 'completed').length,
    avgRating: sessions.filter(s => s.success_rating).reduce((sum, s) => sum + s.success_rating, 0) / sessions.filter(s => s.success_rating).length || 0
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
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="text-white/60 text-sm">Total Sessions</p>
                <p className="text-white font-semibold">{summaryStats.totalSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Active</p>
                <p className="text-white font-semibold">{summaryStats.activeSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Rating</p>
                <p className="text-white font-semibold">{summaryStats.avgRating.toFixed(1)}/5</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white/60 text-sm">Completed</p>
                <p className="text-white font-semibold">{summaryStats.completedSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <h3 className="text-white text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="bg-cyan-600 hover:bg-cyan-700 h-16">
              <Eye className="h-6 w-6 mr-3" />
              <div className="text-left">
                <p className="font-medium">Start AR Session</p>
                <p className="text-xs opacity-80">Guided troubleshooting</p>
              </div>
            </Button>

            <Button className="bg-blue-600 hover:bg-blue-700 h-16">
              <Video className="h-6 w-6 mr-3" />
              <div className="text-left">
                <p className="font-medium">Remote Assistance</p>
                <p className="text-xs opacity-80">Expert consultation</p>
              </div>
            </Button>

            <Button className="bg-purple-600 hover:bg-purple-700 h-16">
              <Monitor className="h-6 w-6 mr-3" />
              <div className="text-left">
                <p className="font-medium">VR Training</p>
                <p className="text-xs opacity-80">Practice procedures</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sessions List */}
      <div className="flex justify-between items-center">
        <h3 className="text-white text-lg font-semibold">AR/VR Sessions</h3>
        <Button className="bg-cyan-600 hover:bg-cyan-700">
          <Plus className="h-4 w-4 mr-2" />
          New Session
        </Button>
      </div>

      <div className="space-y-4">
        {sessions.map((session) => (
          <Card key={session.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    {getSessionTypeIcon(session.session_type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-white font-medium">{session.equipment_type}</h4>
                      <Badge variant="outline" className={getSessionTypeColor(session.session_type)}>
                        {session.session_type.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-white/70 text-sm">{session.problem_description}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getStatusColor(session.status)}>
                    {session.status}
                  </Badge>
                  {session.success_rating && (
                    <div className="flex items-center gap-1">
                      {getRatingStars(session.success_rating)}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Participants</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="text-white">Tech: {session.technician_name}</p>
                    <p className="text-white/70">Expert: {session.expert_name}</p>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Duration</span>
                  </div>
                  <p className="text-white font-medium">{session.duration_minutes} minutes</p>
                  <p className="text-white/60 text-xs">
                    Started: {session.started_at.toLocaleTimeString()}
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Settings className="h-4 w-4 text-orange-400" />
                    <span className="text-white/80 text-sm">Progress</span>
                  </div>
                  <p className="text-white font-medium">
                    {session.instruction_steps.length} steps
                  </p>
                  <p className="text-white/60 text-xs">
                    {session.status === 'completed' ? 'All completed' : 'In progress'}
                  </p>
                </div>
              </div>

              {/* Instruction Steps */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">Instruction Steps</h5>
                <div className="space-y-2">
                  {session.instruction_steps.map((step: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-cyan-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
                        {index + 1}
                      </div>
                      <span className="text-white/80 text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                {session.status === 'active' ? (
                  <>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <Eye className="h-4 w-4 mr-2" />
                      Join Session
                    </Button>
                    <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      View Live
                    </Button>
                  </>
                ) : (
                  <>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Play className="h-4 w-4 mr-2" />
                      View Recording
                    </Button>
                    <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      Session Report
                    </Button>
                  </>
                )}
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Download Assets
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ARTroubleshootingHub;