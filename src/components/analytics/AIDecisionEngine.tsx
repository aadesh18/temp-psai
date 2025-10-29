import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  Target,
  Zap,
  TrendingUp,
  Activity
} from 'lucide-react';

const AIDecisionEngine: React.FC = () => {
  const [decisionLogs, setDecisionLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock AI decision data
    const mockDecisions = [
      {
        id: '1',
        decision_context: 'maintenance_scheduling',
        input_data: { equipment_type: 'HVAC', priority: 'high', location: 'Building A' },
        decision_output: { 
          recommended_action: 'Schedule immediate inspection',
          assigned_technician: 'John Smith',
          estimated_completion: '2 hours'
        },
        confidence_score: 0.94,
        outcome_verification: 'correct',
        processing_time_ms: 245,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        decision_context: 'vendor_assignment',
        input_data: { service_type: 'plumbing', urgency: 'emergency', budget_range: '$500-1000' },
        decision_output: {
          selected_vendor: 'ProPlumb Solutions',
          estimated_cost: '$750',
          arrival_time: '45 minutes'
        },
        confidence_score: 0.89,
        outcome_verification: 'correct',
        processing_time_ms: 156,
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        decision_context: 'priority_routing',
        input_data: { request_type: 'electrical', tenant_tier: 'premium', safety_risk: 'medium' },
        decision_output: {
          priority_level: 'high',
          escalation_path: 'senior_technician',
          response_time: '4 hours'
        },
        confidence_score: 0.87,
        outcome_verification: 'pending',
        processing_time_ms: 178,
        created_at: new Date().toISOString()
      }
    ];

    setDecisionLogs(mockDecisions);
    setLoading(false);
  }, []);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-400';
    if (confidence >= 0.8) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getVerificationColor = (verification: string) => {
    switch (verification) {
      case 'correct': return 'border-green-400 text-green-400';
      case 'incorrect': return 'border-red-400 text-red-400';
      case 'partially_correct': return 'border-yellow-400 text-yellow-400';
      default: return 'border-blue-400 text-blue-400';
    }
  };

  const summaryStats = {
    totalDecisions: decisionLogs.length,
    avgConfidence: decisionLogs.reduce((acc, log) => acc + log.confidence_score, 0) / decisionLogs.length,
    correctDecisions: decisionLogs.filter(log => log.outcome_verification === 'correct').length,
    avgProcessingTime: decisionLogs.reduce((acc, log) => acc + log.processing_time_ms, 0) / decisionLogs.length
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
              <Brain className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Total Decisions</p>
                <p className="text-white font-semibold">{summaryStats.totalDecisions}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Confidence</p>
                <p className="text-white font-semibold">{(summaryStats.avgConfidence * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Accuracy Rate</p>
                <p className="text-white font-semibold">{((summaryStats.correctDecisions / summaryStats.totalDecisions) * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Processing</p>
                <p className="text-white font-semibold">{summaryStats.avgProcessingTime.toFixed(0)}ms</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Decision Logs */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Recent AI Decisions</h3>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Brain className="h-4 w-4 mr-2" />
            View All Decisions
          </Button>
        </div>

        {decisionLogs.map((log) => (
          <Card key={log.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Brain className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium capitalize">
                      {log.decision_context.replace('_', ' ')} Decision
                    </h4>
                    <p className="text-white/70 text-sm">
                      Processed in {log.processing_time_ms}ms
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getVerificationColor(log.outcome_verification)}>
                    {log.outcome_verification}
                  </Badge>
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    {(log.confidence_score * 100).toFixed(0)}% confidence
                  </Badge>
                </div>
              </div>

              {/* Input Data */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">Input Parameters</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {Object.entries(log.input_data).map(([key, value]) => (
                    <div key={key} className="p-2 bg-white/5 rounded">
                      <span className="text-white/60 text-xs capitalize">{key.replace('_', ' ')}</span>
                      <p className="text-white text-sm font-medium">{String(value)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decision Output */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">AI Decision Output</h5>
                <div className="p-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-400/20">
                  {Object.entries(log.decision_output).map(([key, value]) => (
                    <div key={key} className="mb-2 last:mb-0">
                      <span className="text-blue-200 text-sm capitalize">{key.replace('_', ' ')}: </span>
                      <span className="text-white font-medium">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confidence Score */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white/80 text-sm">Decision Confidence</span>
                  <span className={`font-semibold ${getConfidenceColor(log.confidence_score)}`}>
                    {(log.confidence_score * 100).toFixed(1)}%
                  </span>
                </div>
                <Progress value={log.confidence_score * 100} className="h-2" />
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Provide Feedback
                </Button>
                {log.outcome_verification === 'pending' && (
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Verify Outcome
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AIDecisionEngine;