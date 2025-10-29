import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Camera, 
  Scan, 
  Eye, 
  CheckCircle, 
  AlertTriangle,
  Zap,
  Target,
  Upload
} from 'lucide-react';

const ComputerVisionInterface: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mockAnalysisResults = {
    detectedEquipment: [
      {
        type: 'HVAC Unit',
        model: 'Carrier 24ABC6',
        confidence: 0.94,
        condition: 'good',
        issues: []
      },
      {
        type: 'Air Filter',
        model: 'Standard 16x25x1',
        confidence: 0.87,
        condition: 'needs_replacement',
        issues: ['Dirty/Clogged', 'Reduced Airflow']
      }
    ],
    lightingConditions: 'good',
    imageQuality: 0.91,
    processingTime: 2.3,
    recommendations: [
      'Replace air filter immediately',
      'Check refrigerant levels',
      'Schedule preventive maintenance'
    ]
  };

  const handleCameraCapture = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleImageCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
        startAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = () => {
    setIsScanning(true);
    setAnalysisResults(null);
    
    // Simulate CV processing
    setTimeout(() => {
      setAnalysisResults(mockAnalysisResults);
      setIsScanning(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Computer Vision Header */}
      <div className="text-center space-y-2">
        <h3 className="text-white text-lg font-semibold flex items-center justify-center gap-2">
          <Eye className="h-5 w-5" />
          AI Computer Vision Recognition
        </h3>
        <p className="text-white/70">Point camera at equipment for instant AI-powered analysis</p>
      </div>

      {/* Camera Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Camera Preview/Capture Area */}
            <div className="relative bg-black/30 rounded-lg border-2 border-dashed border-white/30 aspect-video flex items-center justify-center">
              {capturedImage ? (
                <img 
                  src={capturedImage} 
                  alt="Captured equipment" 
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-center space-y-2">
                  <Camera className="h-12 w-12 text-white/50 mx-auto" />
                  <p className="text-white/60">Tap to capture equipment image</p>
                </div>
              )}
              
              {isScanning && (
                <div className="absolute inset-0 bg-blue-600/20 rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <Scan className="h-8 w-8 text-blue-400 animate-pulse mx-auto" />
                    <p className="text-white">Analyzing equipment...</p>
                    <Progress value={66} className="w-32" />
                  </div>
                </div>
              )}
            </div>

            {/* Camera Controls */}
            <div className="flex gap-3">
              <Button 
                onClick={handleCameraCapture}
                disabled={isScanning}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                <Camera className="h-4 w-4 mr-2" />
                Capture Equipment
              </Button>
              <Button 
                onClick={startAnalysis}
                disabled={!capturedImage || isScanning}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Zap className="h-4 w-4 mr-2" />
                Analyze
              </Button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageCapture}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysisResults && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="h-5 w-5" />
              Detection Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Processing Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xl font-bold text-white">{(analysisResults.confidence * 100).toFixed(0)}%</div>
                <div className="text-white/60 text-sm">Confidence</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white">{analysisResults.processingTime}s</div>
                <div className="text-white/60 text-sm">Processing</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white">{(analysisResults.imageQuality * 100).toFixed(0)}%</div>
                <div className="text-white/60 text-sm">Quality</div>
              </div>
            </div>

            {/* Detected Equipment */}
            <div className="space-y-3">
              <h4 className="text-white font-medium">Detected Equipment</h4>
              {analysisResults.detectedEquipment.map((equipment: any, index: number) => (
                <div key={index} className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Scan className="h-4 w-4 text-blue-400" />
                      <span className="text-white font-medium">{equipment.type}</span>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={equipment.condition === 'good' ? 'border-green-400 text-green-400' : 'border-red-400 text-red-400'}
                    >
                      {equipment.condition.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="text-white/70 text-sm mb-2">Model: {equipment.model}</div>
                  <div className="text-white/70 text-sm">Confidence: {(equipment.confidence * 100).toFixed(0)}%</div>
                  {equipment.issues.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {equipment.issues.map((issue: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 text-red-300 text-sm">
                          <AlertTriangle className="h-3 w-3" />
                          {issue}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Recommendations */}
            <div className="space-y-3">
              <h4 className="text-white font-medium">AI Recommendations</h4>
              {analysisResults.recommendations.map((recommendation: string, index: number) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-blue-600/20 rounded">
                  <CheckCircle className="h-4 w-4 text-blue-400" />
                  <span className="text-white text-sm">{recommendation}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">2,847</div>
            <div className="text-white/60 text-sm">Scans Today</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">94%</div>
            <div className="text-white/60 text-sm">Accuracy</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">156</div>
            <div className="text-white/60 text-sm">Issues Found</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">2.1s</div>
            <div className="text-white/60 text-sm">Avg Speed</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ComputerVisionInterface;