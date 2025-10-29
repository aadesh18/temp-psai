import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Eye, 
  Camera, 
  AlertTriangle,
  CheckCircle,
  Zap,
  Target,
  Image,
  Upload
} from 'lucide-react';

const ComputerVisionDiagnosis: React.FC = () => {
  const [diagnoses, setDiagnoses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock computer vision diagnosis data
    const mockDiagnoses = [
      {
        id: '1',
        equipment_type: 'HVAC Unit',
        image_url: '/api/placeholder/400/300',
        diagnosis_results: {
          primary_issue: 'Dirty air filter detected',
          secondary_issues: ['Minor corrosion on housing', 'Loose electrical connection'],
          overall_condition: 'Fair'
        },
        detected_issues: [
          { type: 'blockage', severity: 'high', confidence: 0.94, location: 'air_filter' },
          { type: 'corrosion', severity: 'low', confidence: 0.78, location: 'housing' },
          { type: 'loose_connection', severity: 'medium', confidence: 0.85, location: 'electrical_panel' }
        ],
        severity_assessment: 'medium',
        confidence_score: 0.92,
        visual_markers: [
          { type: 'bounding_box', coordinates: [120, 80, 280, 180], label: 'Dirty Filter' },
          { type: 'highlight', coordinates: [300, 50, 350, 100], label: 'Corrosion' }
        ],
        recommended_actions: ['Replace air filter immediately', 'Clean housing exterior', 'Tighten electrical connections'],
        parts_identification: ['Standard HVAC filter 20x25x1', 'Electrical wire nuts', 'Housing cleaning solution'],
        processing_time_ms: 2340,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        equipment_type: 'Water Heater',
        image_url: '/api/placeholder/400/300',
        diagnosis_results: {
          primary_issue: 'Significant mineral buildup',
          secondary_issues: ['Temperature gauge malfunction', 'Insulation damage'],
          overall_condition: 'Poor'
        },
        detected_issues: [
          { type: 'mineral_buildup', severity: 'high', confidence: 0.96, location: 'tank_bottom' },
          { type: 'gauge_failure', severity: 'medium', confidence: 0.81, location: 'temperature_gauge' },
          { type: 'insulation_damage', severity: 'low', confidence: 0.73, location: 'tank_exterior' }
        ],
        severity_assessment: 'high',
        confidence_score: 0.88,
        visual_markers: [
          { type: 'bounding_box', coordinates: [50, 200, 200, 350], label: 'Mineral Buildup' },
          { type: 'circle', coordinates: [320, 120, 30], label: 'Faulty Gauge' }
        ],
        recommended_actions: ['Flush tank to remove minerals', 'Replace temperature gauge', 'Repair insulation'],
        parts_identification: ['Temperature gauge assembly', 'Tank insulation wrap', 'Flushing equipment'],
        processing_time_ms: 1890,
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        equipment_type: 'Electrical Panel',
        image_url: '/api/placeholder/400/300',
        diagnosis_results: {
          primary_issue: 'Overheating detected',
          secondary_issues: ['Wire discoloration', 'Breaker wear'],
          overall_condition: 'Critical'
        },
        detected_issues: [
          { type: 'overheating', severity: 'critical', confidence: 0.98, location: 'main_breaker' },
          { type: 'wire_damage', severity: 'high', confidence: 0.89, location: 'circuit_12' },
          { type: 'breaker_wear', severity: 'medium', confidence: 0.76, location: 'multiple_circuits' }
        ],
        severity_assessment: 'critical',
        confidence_score: 0.95,
        visual_markers: [
          { type: 'thermal_highlight', coordinates: [150, 100, 250, 200], label: 'Heat Signature' },
          { type: 'bounding_box', coordinates: [80, 150, 180, 250], label: 'Damaged Wires' }
        ],
        recommended_actions: ['EMERGENCY: Shut off main power', 'Replace main breaker', 'Rewire affected circuits'],
        parts_identification: ['200A main breaker', '12 AWG electrical wire', 'Wire nuts and connectors'],
        processing_time_ms: 1560,
        created_at: new Date().toISOString()
      }
    ];

    setDiagnoses(mockDiagnoses);
    setLoading(false);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-600 text-red-400 bg-red-600/20';
      case 'high': return 'border-red-400 text-red-400 bg-red-400/20';
      case 'medium': return 'border-yellow-400 text-yellow-400 bg-yellow-400/20';
      default: return 'border-green-400 text-green-400 bg-green-400/20';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-400';
    if (confidence >= 0.8) return 'text-yellow-400';
    return 'text-red-400';
  };

  const summaryStats = {
    totalDiagnoses: diagnoses.length,
    criticalIssues: diagnoses.filter(d => d.severity_assessment === 'critical').length,
    avgConfidence: diagnoses.reduce((acc, d) => acc + d.confidence_score, 0) / diagnoses.length,
    avgProcessingTime: diagnoses.reduce((acc, d) => acc + d.processing_time_ms, 0) / diagnoses.length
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
                <div className="h-32 bg-white/20 rounded"></div>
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
              <Eye className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Total Scans</p>
                <p className="text-white font-semibold">{summaryStats.totalDiagnoses}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-white/60 text-sm">Critical Issues</p>
                <p className="text-white font-semibold">{summaryStats.criticalIssues}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Accuracy</p>
                <p className="text-white font-semibold">{(summaryStats.avgConfidence * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Speed</p>
                <p className="text-white font-semibold">{(summaryStats.avgProcessingTime / 1000).toFixed(1)}s</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upload New Image */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Upload className="h-5 w-5 text-blue-400" />
              <div>
                <h3 className="text-white font-medium">New Equipment Diagnosis</h3>
                <p className="text-white/60 text-sm">Upload an image for AI-powered equipment analysis</p>
              </div>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Camera className="h-4 w-4 mr-2" />
              Upload Image
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Computer Vision Diagnoses */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Recent Computer Vision Diagnoses</h3>
          <Button className="bg-green-600 hover:bg-green-700">
            <Eye className="h-4 w-4 mr-2" />
            View All Scans
          </Button>
        </div>

        {diagnoses.map((diagnosis) => (
          <Card key={diagnosis.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Eye className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">
                      {diagnosis.equipment_type} Analysis
                    </h4>
                    <p className="text-white/70 text-sm">
                      Processed in {(diagnosis.processing_time_ms / 1000).toFixed(1)}s
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getSeverityColor(diagnosis.severity_assessment)}>
                    {diagnosis.severity_assessment} severity
                  </Badge>
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    {(diagnosis.confidence_score * 100).toFixed(0)}% confidence
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
                {/* Image Analysis */}
                <div>
                  <h5 className="text-white/80 font-medium mb-3">Visual Analysis</h5>
                  <div className="relative bg-white/5 rounded-lg p-4 aspect-video">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg">
                      <Image className="h-16 w-16 text-white/40" />
                    </div>
                    <div className="absolute bottom-2 right-2">
                      <Badge variant="outline" className="border-green-400 text-green-400 text-xs">
                        AI Analyzed
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Diagnosis Results */}
                <div>
                  <h5 className="text-white/80 font-medium mb-3">Diagnosis Results</h5>
                  <div className="space-y-3">
                    <div className="p-3 bg-white/5 rounded-lg">
                      <span className="text-red-200 text-sm">Primary Issue: </span>
                      <span className="text-white font-medium">{diagnosis.diagnosis_results.primary_issue}</span>
                    </div>
                    <div className="p-3 bg-white/5 rounded-lg">
                      <span className="text-yellow-200 text-sm">Overall Condition: </span>
                      <span className="text-white font-medium">{diagnosis.diagnosis_results.overall_condition}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detected Issues */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-3">Detected Issues</h5>
                <div className="space-y-2">
                  {diagnosis.detected_issues.map((issue: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className={`h-4 w-4 ${
                          issue.severity === 'critical' ? 'text-red-400' :
                          issue.severity === 'high' ? 'text-orange-400' :
                          issue.severity === 'medium' ? 'text-yellow-400' : 'text-green-400'
                        }`} />
                        <div>
                          <span className="text-white capitalize">{issue.type.replace('_', ' ')}</span>
                          <p className="text-white/60 text-sm">Location: {issue.location.replace('_', ' ')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={getSeverityColor(issue.severity)}>
                          {issue.severity}
                        </Badge>
                        <span className={`text-sm ${getConfidenceColor(issue.confidence)}`}>
                          {(issue.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-3">Recommended Actions</h5>
                <div className="space-y-2">
                  {diagnosis.recommended_actions.map((action: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-white/5 rounded">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-white text-sm">{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Parts Identification */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-3">Identified Parts Needed</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {diagnosis.parts_identification.map((part: string, index: number) => (
                    <div key={index} className="p-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded border border-blue-400/20">
                      <span className="text-white text-sm">{part}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Create Work Order
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Full Analysis
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Verify Results
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ComputerVisionDiagnosis;