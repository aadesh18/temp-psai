import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Play, RefreshCw } from 'lucide-react';
import { DetectionMode, AnalysisAlgorithm } from '@/types/pattern-detection';

interface ControlPanelProps {
  detectionMode: DetectionMode;
  setDetectionMode: (mode: DetectionMode) => void;
  selectedAlgorithm: AnalysisAlgorithm;
  setSelectedAlgorithm: (algorithm: AnalysisAlgorithm) => void;
  onRunDetection: () => void;
  isRunning: boolean;
  correlationsCount: number;
  anomaliesCount: number;
  clustersCount: number;
  predictionsCount: number;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  detectionMode,
  setDetectionMode,
  selectedAlgorithm,
  setSelectedAlgorithm,
  onRunDetection,
  isRunning,
  correlationsCount,
  anomaliesCount,
  clustersCount,
  predictionsCount
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Advanced Pattern Detection Engine
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Mode:</span>
              <div className="flex gap-2">
                <Button
                  variant={detectionMode === 'realtime' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setDetectionMode('realtime')}
                >
                  Real-time
                </Button>
                <Button
                  variant={detectionMode === 'batch' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setDetectionMode('batch')}
                >
                  Batch
                </Button>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Algorithm:</span>
              <div className="flex gap-2">
                <Button
                  variant={selectedAlgorithm === 'ml' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedAlgorithm('ml')}
                >
                  ML
                </Button>
                <Button
                  variant={selectedAlgorithm === 'statistical' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedAlgorithm('statistical')}
                >
                  Statistical
                </Button>
                <Button
                  variant={selectedAlgorithm === 'hybrid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedAlgorithm('hybrid')}
                >
                  Hybrid
                </Button>
              </div>
            </div>
          </div>
          
          <Button onClick={onRunDetection} disabled={isRunning} className="flex items-center gap-2">
            {isRunning ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {isRunning ? 'Processing...' : 'Run Detection'}
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{correlationsCount}</div>
            <div className="text-muted-foreground">Correlations</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{anomaliesCount}</div>
            <div className="text-muted-foreground">Anomalies</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{clustersCount}</div>
            <div className="text-muted-foreground">Clusters</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">{predictionsCount}</div>
            <div className="text-muted-foreground">Predictions</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ControlPanel;