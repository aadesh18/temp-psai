
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Database, 
  TrendingUp, 
  Settings,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  BarChart3
} from 'lucide-react';

interface TrainingJob {
  id: string;
  modelName: string;
  status: 'queued' | 'training' | 'completed' | 'failed' | 'paused';
  progress: number;
  accuracy: number;
  loss: number;
  epochs: number;
  currentEpoch: number;
  startedAt: string;
  estimatedTimeRemaining: string;
  datasetSize: number;
}

const AIModelTraining: React.FC = () => {
  const [trainingJobs, setTrainingJobs] = useState<TrainingJob[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTrainingJobs();
    const interval = setInterval(fetchTrainingJobs, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchTrainingJobs = async () => {
    // Simulate API call with real-time updates
    const mockJobs: TrainingJob[] = [
      {
        id: '1',
        modelName: 'Equipment Failure Predictor v2.1',
        status: 'training',
        progress: 67,
        accuracy: 92.4,
        loss: 0.087,
        epochs: 100,
        currentEpoch: 67,
        startedAt: '2024-03-20T14:30:00Z',
        estimatedTimeRemaining: '45 minutes',
        datasetSize: 25000
      },
      {
        id: '2',
        modelName: 'Priority Classification Engine',
        status: 'completed',
        progress: 100,
        accuracy: 94.8,
        loss: 0.052,
        epochs: 50,
        currentEpoch: 50,
        startedAt: '2024-03-20T10:15:00Z',
        estimatedTimeRemaining: '0 minutes',
        datasetSize: 15000
      },
      {
        id: '3',
        modelName: 'Resource Optimization Model',
        status: 'queued',
        progress: 0,
        accuracy: 0,
        loss: 0,
        epochs: 75,
        currentEpoch: 0,
        startedAt: '',
        estimatedTimeRemaining: '2 hours',
        datasetSize: 18000
      },
      {
        id: '4',
        modelName: 'Anomaly Detection System',
        status: 'failed',
        progress: 23,
        accuracy: 67.2,
        loss: 0.234,
        epochs: 80,
        currentEpoch: 18,
        startedAt: '2024-03-20T12:00:00Z',
        estimatedTimeRemaining: 'Failed',
        datasetSize: 12000
      }
    ];

    setTrainingJobs(mockJobs);
    setIsLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'training': return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      case 'completed': return 'bg-green-500/20 text-green-300 border-green-500/50';
      case 'queued': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'failed': return 'bg-red-500/20 text-red-300 border-red-500/50';
      case 'paused': return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'training': return <Play className="h-4 w-4" />;
      case 'completed': return <CheckCircle2 className="h-4 w-4" />;
      case 'queued': return <Settings className="h-4 w-4" />;
      case 'failed': return <AlertTriangle className="h-4 w-4" />;
      case 'paused': return <Pause className="h-4 w-4" />;
      default: return <Settings className="h-4 w-4" />;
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
      {/* Training Overview */}
      <Card className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-6 w-6 text-blue-400" />
            AI Model Training Center
          </CardTitle>
          <p className="text-blue-200">Monitor and manage machine learning model training jobs</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Play className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-400">
                {trainingJobs.filter(j => j.status === 'training').length}
              </div>
              <div className="text-sm text-gray-300">Active Training</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">
                {trainingJobs.filter(j => j.status === 'completed').length}
              </div>
              <div className="text-sm text-gray-300">Completed</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Settings className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-400">
                {trainingJobs.filter(j => j.status === 'queued').length}
              </div>
              <div className="text-sm text-gray-300">Queued</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Database className="h-6 w-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-400">
                {trainingJobs.reduce((acc, j) => acc + j.datasetSize, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-300">Total Training Data</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Training Jobs */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-purple-500" />
          Training Jobs
        </h2>

        {trainingJobs.map((job) => (
          <Card key={job.id} className="bg-gray-900/95 border-gray-700/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{job.modelName}</h3>
                  <p className="text-sm text-gray-400">
                    Dataset: {job.datasetSize.toLocaleString()} samples
                  </p>
                </div>
                <Badge className={`border ${getStatusColor(job.status)}`}>
                  {getStatusIcon(job.status)}
                  <span className="ml-1">{job.status.toUpperCase()}</span>
                </Badge>
              </div>

              {/* Progress Bar */}
              {job.status === 'training' && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">Training Progress</span>
                    <span className="text-sm font-medium text-white">
                      Epoch {job.currentEpoch}/{job.epochs} ({job.progress}%)
                    </span>
                  </div>
                  <Progress value={job.progress} className="h-2" />
                  <div className="flex items-center justify-between mt-1 text-xs text-gray-400">
                    <span>Started: {new Date(job.startedAt).toLocaleTimeString()}</span>
                    <span>ETA: {job.estimatedTimeRemaining}</span>
                  </div>
                </div>
              )}

              {/* Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <div className="text-lg font-bold text-green-400">
                    {job.accuracy > 0 ? `${job.accuracy}%` : 'N/A'}
                  </div>
                  <div className="text-xs text-gray-400">Accuracy</div>
                </div>
                <div className="text-center p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <div className="text-lg font-bold text-blue-400">
                    {job.loss > 0 ? job.loss.toFixed(3) : 'N/A'}
                  </div>
                  <div className="text-xs text-gray-400">Loss</div>
                </div>
                <div className="text-center p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <div className="text-lg font-bold text-purple-400">
                    {job.epochs}
                  </div>
                  <div className="text-xs text-gray-400">Total Epochs</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {job.status === 'training' ? (
                    <Button size="sm" variant="outline">
                      <Pause className="h-4 w-4 mr-2" />
                      Pause
                    </Button>
                  ) : job.status === 'paused' ? (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Play className="h-4 w-4 mr-2" />
                      Resume
                    </Button>
                  ) : job.status === 'failed' ? (
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Retry
                    </Button>
                  ) : job.status === 'completed' ? (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Deploy Model
                    </Button>
                  ) : null}
                  
                  <Button size="sm" variant="outline">
                    View Logs
                  </Button>
                  <Button size="sm" variant="outline">
                    Metrics
                  </Button>
                </div>
                
                <div className="text-sm text-gray-400">
                  Job ID: {job.id}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="bg-gray-900/95 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white">Training Operations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Brain className="h-4 w-4 mr-2" />
              Start New Training
            </Button>
            <Button variant="outline">
              <Database className="h-4 w-4 mr-2" />
              Manage Datasets
            </Button>
            <Button variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              Training History
            </Button>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Training Config
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIModelTraining;
