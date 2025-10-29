import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AdvancedPatternDetectionProps, DetectionMode, AnalysisAlgorithm } from '@/types/pattern-detection';
import { 
  runCorrelationAnalysis, 
  detectAnomalies, 
  generateClusterAnalysis, 
  generatePredictivePatterns 
} from '@/utils/pattern-analysis';
import ControlPanel from '@/components/pattern-detection/ControlPanel';
import CorrelationAnalysis from '@/components/pattern-detection/CorrelationAnalysis';
import AnomalyDetection from '@/components/pattern-detection/AnomalyDetection';
import ClusterAnalysis from '@/components/pattern-detection/ClusterAnalysis';
import PredictivePatterns from '@/components/pattern-detection/PredictivePatterns';

const AdvancedPatternDetection: React.FC<AdvancedPatternDetectionProps> = ({ 
  patterns, 
  onRunDetection,
  isRunning = false 
}) => {
  const [detectionMode, setDetectionMode] = useState<DetectionMode>('realtime');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AnalysisAlgorithm>('hybrid');

  // Generate analysis data
  const correlations = runCorrelationAnalysis(patterns);
  const anomalies = detectAnomalies(patterns);
  const clusters = generateClusterAnalysis(patterns);
  const predictions = generatePredictivePatterns(patterns);

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <ControlPanel
        detectionMode={detectionMode}
        setDetectionMode={setDetectionMode}
        selectedAlgorithm={selectedAlgorithm}
        setSelectedAlgorithm={setSelectedAlgorithm}
        onRunDetection={onRunDetection}
        isRunning={isRunning}
        correlationsCount={correlations.length}
        anomaliesCount={anomalies.length}
        clustersCount={clusters.length}
        predictionsCount={predictions.length}
      />

      <Tabs defaultValue="correlations" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="correlations">Correlations</TabsTrigger>
          <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
          <TabsTrigger value="clusters">Clusters</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
        </TabsList>

        <TabsContent value="correlations" className="space-y-4">
          <CorrelationAnalysis correlations={correlations} />
        </TabsContent>

        <TabsContent value="anomalies" className="space-y-4">
          <AnomalyDetection anomalies={anomalies} />
        </TabsContent>

        <TabsContent value="clusters" className="space-y-4">
          <ClusterAnalysis clusters={clusters} />
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          <PredictivePatterns predictions={predictions} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdvancedPatternDetection;