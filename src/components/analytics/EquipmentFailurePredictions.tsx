import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle, 
  Wrench, 
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const EquipmentFailurePredictions: React.FC = () => {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    setLoading(true);
    try {
      // For now, use mock data since we don't have real predictions yet
      const mockPredictions = [
        {
          id: '1',
          equipment_type: 'HVAC',
          equipment_id: 'HVAC-4B-001',
          failure_probability: 0.85,
          predicted_failure_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          confidence_score: 0.92,
          cost_impact_estimate: 4500,
          recommended_actions: ['Immediate inspection', 'Replace air filter', 'Check refrigerant levels'],
          factors: {
            age: 12,
            usage_hours: 8760,
            maintenance_overdue: true,
            environmental_stress: 'high'
          },
          property_name: 'Oak Manor Apartments - Unit 4B'
        },
        {
          id: '2',
          equipment_type: 'Plumbing',
          equipment_id: 'PLUMB-2A-003',
          failure_probability: 0.65,
          predicted_failure_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
          confidence_score: 0.78,
          cost_impact_estimate: 1200,
          recommended_actions: ['Pipe inspection', 'Pressure test', 'Preventive replacement'],
          factors: {
            age: 8,
            pressure_variations: 'moderate',
            corrosion_indicators: 'present'
          },
          property_name: 'Sunset Ridge Complex - Unit 2A'
        },
        {
          id: '3',
          equipment_type: 'Electrical',
          equipment_id: 'ELEC-1C-007',
          failure_probability: 0.42,
          predicted_failure_date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
          confidence_score: 0.81,
          cost_impact_estimate: 2100,
          recommended_actions: ['Circuit inspection', 'Load analysis', 'Upgrade planning'],
          factors: {
            age: 5,
            load_factor: 'high',
            temperature_stress: 'moderate'
          },
          property_name: 'Downtown Lofts - Unit 1C'
        }
      ];

      setPredictions(mockPredictions);
    } catch (error) {
      console.error('Error fetching predictions:', error);
      toast.error('Failed to load equipment predictions');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (probability: number) => {
    if (probability >= 0.8) return 'border-red-400 text-red-400';
    if (probability >= 0.6) return 'border-yellow-400 text-yellow-400';
    return 'border-green-400 text-green-400';
  };

  const getSeverityText = (probability: number) => {
    if (probability >= 0.8) return 'Critical';
    if (probability >= 0.6) return 'High';
    return 'Medium';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getDaysUntilFailure = (dateString: string) => {
    const days = Math.ceil((new Date(dateString).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return days;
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
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            Equipment Failure Predictions
          </CardTitle>
          <p className="text-white/60">
            AI-powered failure prediction models analyzing equipment health and predicting potential failures
          </p>
        </CardHeader>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-white/60 text-sm">Critical Risk</p>
                <p className="text-white font-semibold">1 Equipment</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-white/60 text-sm">Avg. Time to Failure</p>
                <p className="text-white font-semibold">60 Days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Potential Cost Impact</p>
                <p className="text-white font-semibold">$7,800</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Model Accuracy</p>
                <p className="text-white font-semibold">94.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Predictions List */}
      <div className="space-y-4">
        {predictions.map((prediction) => (
          <Card key={prediction.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-white font-semibold text-lg">{prediction.equipment_type}</h3>
                    <Badge variant="outline" className={getSeverityColor(prediction.failure_probability)}>
                      {getSeverityText(prediction.failure_probability)}
                    </Badge>
                    <Badge variant="outline" className="border-white/20 text-white">
                      {prediction.equipment_id}
                    </Badge>
                  </div>
                  <p className="text-white/80 text-sm">{prediction.property_name}</p>
                </div>
                
                <div className="text-right">
                  <p className="text-white/60 text-sm">Failure Probability</p>
                  <p className="text-2xl font-bold text-white">{Math.round(prediction.failure_probability * 100)}%</p>
                  <p className="text-white/60 text-xs">Confidence: {Math.round(prediction.confidence_score * 100)}%</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Predicted Failure Date</span>
                  </div>
                  <p className="text-white font-medium">{formatDate(prediction.predicted_failure_date)}</p>
                  <p className="text-white/60 text-xs">
                    {getDaysUntilFailure(prediction.predicted_failure_date)} days from now
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Cost Impact</span>
                  </div>
                  <p className="text-white font-medium">${prediction.cost_impact_estimate.toLocaleString()}</p>
                  <p className="text-white/60 text-xs">Estimated repair cost</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Actions Required</span>
                  </div>
                  <p className="text-white font-medium">{prediction.recommended_actions.length} items</p>
                  <p className="text-white/60 text-xs">Preventive measures</p>
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="border-t border-white/10 pt-4">
                <h4 className="text-white font-medium mb-3">Recommended Actions</h4>
                <div className="space-y-2">
                  {prediction.recommended_actions.map((action: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="text-white/80 text-sm">{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Schedule Inspection
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Create Work Order
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EquipmentFailurePredictions;