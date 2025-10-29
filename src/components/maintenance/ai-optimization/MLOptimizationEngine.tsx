
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  TrendingUp, 
  Target, 
  Zap,
  Activity,
  BarChart3,
  Cpu,
  Database,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface MLModel {
  id: string;
  name: string;
  type: 'predictive' | 'optimization' | 'classification' | 'recommendation';
  accuracy: number;
  status: 'training' | 'deployed' | 'testing' | 'offline';
  lastTrained: string;
  predictions: number;
  dataPoints: number;
  performance: {
    precision: number;
    recall: number;
    f1Score: number;
  };
}

const MLOptimizationEngine: React.FC = () => {
  const [models, setModels] = useState<MLModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMLModels();
  }, []);

  const fetchMLModels = async () => {
    // Simulate API call
    const mockModels: MLModel[] = [
      {
        id: '1',
        name: 'Equipment Failure Predictor',
        type: 'predictive',
        accuracy: 94.2,
        status: 'deployed',
        lastTrained: '2024-03-15T10:30:00Z',
        predictions: 1247,
        dataPoints: 15680,
        performance: { precision: 0.942, recall: 0.889, f1Score: 0.915 }
      },
      {
        id: '2',
        name: 'Resource Allocation Optimizer',
        type: 'optimization',
        accuracy: 87.8,
        status: 'deployed',
        lastTrained: '2024-03-18T14:20:00Z',
        predictions: 892,
        dataPoints: 8940,
        performance: { precision: 0.878, recall: 0.845, f1Score: 0.861 }
      },
      {
        id: '3',
        name: 'Priority Classification Engine',
        type: 'classification',
        accuracy: 91.5,
        status: 'training',
        lastTrained: '2024-03-20T09:15:00Z',
        predictions: 456,
        dataPoints: 12340,
        performance: { precision: 0.915, recall: 0.902, f1Score: 0.908 }
      },
      {
        id: '4',
        name: 'Vendor Recommendation System',
        type: 'recommendation',
        accuracy: 89.3,
        status: 'deployed',
        lastTrained: '2024-03-17T11:45:00Z',
        predictions: 234,
        dataPoints: 5670,
        performance: { precision: 0.893, recall: 0.876, f1Score: 0.884 }
      }
    ];

    setModels(mockModels);
    setIsLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'deployed': return 'bg-green-500/20 text-green-300 border-green-500/50';
      case 'training': return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      case 'testing': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'offline': return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'predictive': return <TrendingUp className="h-4 w-4" />;
      case 'optimization': return <Target className="h-4 w-4" />;
      case 'classification': return <BarChart3 className="h-4 w-4" />;
      case 'recommendation': return <Brain className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ML Overview */}
      <Card className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-400" />
            Machine Learning Optimization Engine
          </CardTitle>
          <p className="text-purple-200">Advanced AI models for predictive maintenance and optimization</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Cpu className="h-6 w-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-400">
                {models.filter(m => m.status === 'deployed').length}
              </div>
              <div className="text-sm text-gray-300">Active Models</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Database className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-400">
                {models.reduce((acc, m) => acc + m.predictions, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-300">Total Predictions</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Target className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">
                {Math.round(models.reduce((acc, m) => acc + m.accuracy, 0) / models.length)}%
              </div>
              <div className="text-sm text-gray-300">Avg Accuracy</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Activity className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-400">
                {models.reduce((acc, m) => acc + m.dataPoints, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-300">Training Data Points</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ML Models Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {models.map((model) => (
          <Card key={model.id} className="bg-gray-900/95 border-gray-700/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-800/60 rounded-lg">
                    {getTypeIcon(model.type)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{model.name}</h3>
                    <p className="text-sm text-gray-400 capitalize">{model.type} Model</p>
                  </div>
                </div>
                <Badge className={`border ${getStatusColor(model.status)}`}>
                  {model.status.toUpperCase()}
                </Badge>
              </div>

              {/* Accuracy Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-300">Model Accuracy</span>
                  <span className="text-sm font-medium text-white">{model.accuracy}%</span>
                </div>
                <Progress value={model.accuracy} className="h-2" />
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-2 bg-blue-500/10 rounded">
                  <div className="text-sm font-bold text-blue-400">
                    {(model.performance.precision * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-400">Precision</div>
                </div>
                <div className="text-center p-2 bg-green-500/10 rounded">
                  <div className="text-sm font-bold text-green-400">
                    {(model.performance.recall * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-400">Recall</div>
                </div>
                <div className="text-center p-2 bg-purple-500/10 rounded">
                  <div className="text-sm font-bold text-purple-400">
                    {(model.performance.f1Score * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-400">F1 Score</div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <div>Predictions: {model.predictions.toLocaleString()}</div>
                <div>Training Data: {model.dataPoints.toLocaleString()}</div>
              </div>

              <div className="text-xs text-gray-500 mb-4">
                Last trained: {new Date(model.lastTrained).toLocaleDateString()}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  View Details
                </Button>
                <Button size="sm" variant="outline">
                  Retrain Model
                </Button>
                {model.status === 'deployed' ? (
                  <Button size="sm" variant="outline" className="text-red-400 border-red-400">
                    Stop Model
                  </Button>
                ) : (
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Deploy Model
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="bg-gray-900/95 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white">ML Operations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Brain className="h-4 w-4 mr-2" />
              Train New Model
            </Button>
            <Button variant="outline">
              <Database className="h-4 w-4 mr-2" />
              Data Pipeline
            </Button>
            <Button variant="outline">
              <Activity className="h-4 w-4 mr-2" />
              Model Performance
            </Button>
            <Button variant="outline">
              <Zap className="h-4 w-4 mr-2" />
              Auto-Optimization
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MLOptimizationEngine;
