import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  Clock, 
  AlertTriangle,
  TrendingDown,
  Wrench,
  DollarSign,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const PredictiveMaintenanceScheduler: React.FC = () => {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock predictive maintenance data
    const mockSchedules = [
      {
        id: '1',
        equipment_id: 'HVAC-001',
        equipment_type: 'HVAC System',
        property_id: 'prop-1',
        predicted_failure_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        recommended_maintenance_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        maintenance_type: 'preventive',
        priority_score: 8,
        estimated_cost: 450,
        estimated_duration_hours: 3,
        prediction_confidence: 0.92,
        risk_assessment: {
          failure_probability: 0.85,
          impact_severity: 'high',
          business_impact: 'significant'
        },
        recommended_actions: ['Replace air filters', 'Check refrigerant levels', 'Inspect electrical connections'],
        schedule_status: 'pending'
      },
      {
        id: '2',
        equipment_id: 'PUMP-003',
        equipment_type: 'Water Pump',
        property_id: 'prop-2',
        predicted_failure_date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        recommended_maintenance_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        maintenance_type: 'corrective',
        priority_score: 6,
        estimated_cost: 280,
        estimated_duration_hours: 2,
        prediction_confidence: 0.87,
        risk_assessment: {
          failure_probability: 0.72,
          impact_severity: 'medium',
          business_impact: 'moderate'
        },
        recommended_actions: ['Lubricate bearings', 'Check pump alignment', 'Test pressure settings'],
        schedule_status: 'scheduled'
      },
      {
        id: '3',
        equipment_id: 'ELEV-002',
        equipment_type: 'Elevator',
        property_id: 'prop-1',
        predicted_failure_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        recommended_maintenance_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        maintenance_type: 'routine',
        priority_score: 4,
        estimated_cost: 650,
        estimated_duration_hours: 4,
        prediction_confidence: 0.78,
        risk_assessment: {
          failure_probability: 0.45,
          impact_severity: 'low',
          business_impact: 'minimal'
        },
        recommended_actions: ['Inspect cables', 'Test safety systems', 'Clean shaft'],
        schedule_status: 'pending'
      }
    ];

    setSchedules(mockSchedules);
    setLoading(false);
  }, []);

  const getPriorityColor = (priority: number) => {
    if (priority >= 8) return 'border-red-400 text-red-400';
    if (priority >= 6) return 'border-yellow-400 text-yellow-400';
    return 'border-green-400 text-green-400';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'border-blue-400 text-blue-400';
      case 'completed': return 'border-green-400 text-green-400';
      case 'cancelled': return 'border-red-400 text-red-400';
      default: return 'border-yellow-400 text-yellow-400';
    }
  };

  const summaryStats = {
    totalSchedules: schedules.length,
    highPriorityCount: schedules.filter(s => s.priority_score >= 8).length,
    totalEstimatedCost: schedules.reduce((acc, s) => acc + s.estimated_cost, 0),
    avgConfidence: schedules.reduce((acc, s) => acc + s.prediction_confidence, 0) / schedules.length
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
              <Calendar className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white/60 text-sm">Total Schedules</p>
                <p className="text-white font-semibold">{summaryStats.totalSchedules}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-white/60 text-sm">High Priority</p>
                <p className="text-white font-semibold">{summaryStats.highPriorityCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Est. Total Cost</p>
                <p className="text-white font-semibold">${summaryStats.totalEstimatedCost.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Confidence</p>
                <p className="text-white font-semibold">{(summaryStats.avgConfidence * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Predictive Maintenance Schedules */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Predictive Maintenance Schedule</h3>
          <Button className="bg-purple-600 hover:bg-purple-700">
            <Calendar className="h-4 w-4 mr-2" />
            Create New Schedule
          </Button>
        </div>

        {schedules.map((schedule) => (
          <Card key={schedule.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Wrench className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">
                      {schedule.equipment_type} ({schedule.equipment_id})
                    </h4>
                    <p className="text-white/70 text-sm">
                      {schedule.maintenance_type} maintenance
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getPriorityColor(schedule.priority_score)}>
                    Priority {schedule.priority_score}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(schedule.schedule_status)}>
                    {schedule.schedule_status}
                  </Badge>
                </div>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Recommended Date</span>
                  </div>
                  <p className="text-white font-semibold">
                    {schedule.recommended_maintenance_date.toLocaleDateString()}
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-red-400" />
                    <span className="text-white/80 text-sm">Predicted Failure</span>
                  </div>
                  <p className="text-white font-semibold">
                    {schedule.predicted_failure_date.toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Cost & Duration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Estimated Cost</span>
                  </div>
                  <p className="text-white font-semibold">${schedule.estimated_cost}</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Duration</span>
                  </div>
                  <p className="text-white font-semibold">{schedule.estimated_duration_hours}h</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Confidence</span>
                  </div>
                  <p className="text-white font-semibold">{(schedule.prediction_confidence * 100).toFixed(0)}%</p>
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">Recommended Actions</h5>
                <div className="space-y-2">
                  {schedule.recommended_actions.map((action: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-white/5 rounded">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-white text-sm">{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">Risk Assessment</h5>
                <div className="p-3 bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-lg border border-red-400/20">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <span className="text-red-200 text-sm">Failure Probability: </span>
                      <span className="text-white font-medium">{(schedule.risk_assessment.failure_probability * 100).toFixed(0)}%</span>
                    </div>
                    <div>
                      <span className="text-red-200 text-sm">Impact Severity: </span>
                      <span className="text-white font-medium capitalize">{schedule.risk_assessment.impact_severity}</span>
                    </div>
                    <div>
                      <span className="text-red-200 text-sm">Business Impact: </span>
                      <span className="text-white font-medium capitalize">{schedule.risk_assessment.business_impact}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Schedule Maintenance
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Adjust Prediction
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PredictiveMaintenanceScheduler;