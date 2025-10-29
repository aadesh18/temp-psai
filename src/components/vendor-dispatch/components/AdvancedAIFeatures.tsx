import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Zap, 
  Eye,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
  Target,
  Cpu,
  Activity,
  CheckCircle,
  Globe,
  Mic
} from 'lucide-react';
import { toast } from 'sonner';

interface AIModel {
  id: string;
  name: string;
  type: 'prediction' | 'optimization' | 'communication' | 'analysis';
  accuracy: number;
  status: 'active' | 'training' | 'idle';
  lastTrained: Date;
  predictions: number;
}

interface AIInsight {
  id: string;
  type: 'prediction' | 'recommendation' | 'alert' | 'optimization';
  title: string;
  description: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  actionable: boolean;
}

const AdvancedAIFeatures: React.FC = () => {
  const [models, setModels] = useState<AIModel[]>([]);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [voiceCommandActive, setVoiceCommandActive] = useState(false);

  useEffect(() => {
    // Initialize AI models
    const initialModels: AIModel[] = [
      {
        id: '1',
        name: 'VendorMind Dispatch AI',
        type: 'prediction',
        accuracy: 94.7,
        status: 'active',
        lastTrained: new Date(Date.now() - 86400000),
        predictions: 1247
      },
      {
        id: '2',
        name: 'CostOptimizer Pro',
        type: 'optimization',
        accuracy: 91.2,
        status: 'active',
        lastTrained: new Date(Date.now() - 43200000),
        predictions: 892
      },
      {
        id: '3',
        name: 'OmniTranslate Engine',
        type: 'communication',
        accuracy: 97.8,
        status: 'active',
        lastTrained: new Date(Date.now() - 21600000),
        predictions: 3421
      },
      {
        id: '4',
        name: 'PreventionPredict AI',
        type: 'analysis',
        accuracy: 89.4,
        status: 'training',
        lastTrained: new Date(Date.now() - 3600000),
        predictions: 654
      }
    ];

    setModels(initialModels);

    // Generate AI insights
    const generateInsights = () => {
      const newInsights: AIInsight[] = [
        {
          id: '1',
          type: 'prediction',
          title: 'Equipment Failure Prediction',
          description: 'HVAC system at Sunset Gardens showing 87% probability of failure within 5 days',
          confidence: 87.3,
          impact: 'high',
          timestamp: new Date(),
          actionable: true
        },
        {
          id: '2',
          type: 'optimization',
          title: 'Dynamic Pricing Opportunity',
          description: 'Current market conditions suggest 15% cost reduction for non-urgent plumbing repairs',
          confidence: 92.1,
          impact: 'medium',
          timestamp: new Date(Date.now() - 300000),
          actionable: true
        },
        {
          id: '3',
          type: 'recommendation',
          title: 'Vendor Pre-positioning',
          description: 'Weather forecast suggests pre-positioning 3 vendors in downtown area for storm response',
          confidence: 94.8,
          impact: 'high',
          timestamp: new Date(Date.now() - 600000),
          actionable: true
        },
        {
          id: '4',
          type: 'alert',
          title: 'Communication Pattern Anomaly',
          description: 'Detected 40% increase in tenant complaints at Harbor View - investigation recommended',
          confidence: 76.5,
          impact: 'medium',
          timestamp: new Date(Date.now() - 900000),
          actionable: true
        }
      ];

      setInsights(newInsights);
    };

    generateInsights();
    const interval = setInterval(generateInsights, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleAIAction = (insight: AIInsight) => {
    setIsProcessing(true);
    
    setTimeout(() => {
      toast.success(`AI action initiated: ${insight.title}`);
      
      // Update insight as processed
      setInsights(prev => prev.map(i => 
        i.id === insight.id 
          ? { ...i, actionable: false }
          : i
      ));
      
      setIsProcessing(false);
    }, 2000);
  };

  const handleRetrainModel = (modelId: string) => {
    setModels(prev => prev.map(model => 
      model.id === modelId 
        ? { ...model, status: 'training' as const }
        : model
    ));

    setTimeout(() => {
      setModels(prev => prev.map(model => 
        model.id === modelId 
          ? { 
              ...model, 
              status: 'active' as const,
              accuracy: Math.min(100, model.accuracy + Math.random() * 2),
              lastTrained: new Date()
            }
          : model
      ));
      toast.success('Model retraining completed');
    }, 5000);
  };

  const handleVoiceCommand = () => {
    setVoiceCommandActive(true);
    
    // Simulate voice recognition
    setTimeout(() => {
      setVoiceCommandActive(false);
      toast.success('Voice command processed: "Show me emergency dispatches"');
    }, 3000);
  };

  const getModelIcon = (type: string) => {
    switch (type) {
      case 'prediction': return <TrendingUp className="h-4 w-4" />;
      case 'optimization': return <Target className="h-4 w-4" />;
      case 'communication': return <MessageSquare className="h-4 w-4" />;
      case 'analysis': return <Eye className="h-4 w-4" />;
      default: return <Brain className="h-4 w-4" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'critical': return 'text-red-400 border-red-500';
      case 'high': return 'text-orange-400 border-orange-500';
      case 'medium': return 'text-yellow-400 border-yellow-500';
      case 'low': return 'text-green-400 border-green-500';
      default: return 'text-gray-400 border-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Models Status */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-blue-400" />
                Advanced AI Model Performance
              </CardTitle>
              <p className="text-muted-foreground">
                Real-time AI model monitoring and management dashboard
              </p>
            </div>
            <Button
              onClick={handleVoiceCommand}
              variant={voiceCommandActive ? "destructive" : "outline"}
              className="flex items-center gap-2"
            >
              <Mic className={`h-4 w-4 ${voiceCommandActive ? 'animate-pulse' : ''}`} />
              {voiceCommandActive ? 'Listening...' : 'Voice Command'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {models.map((model) => (
            <Card key={model.id} className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    {getModelIcon(model.type)}
                    <div>
                      <h3 className="font-semibold">{model.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {model.type} Model • {model.predictions.toLocaleString()} predictions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={model.status === 'active' ? 'default' : 'secondary'}>
                      {model.status === 'training' && <Activity className="h-3 w-3 mr-1 animate-spin" />}
                      {model.status}
                    </Badge>
                    <Button
                      onClick={() => handleRetrainModel(model.id)}
                      disabled={model.status === 'training'}
                      size="sm"
                      variant="outline"
                    >
                      <Cpu className="h-3 w-3 mr-1" />
                      Retrain
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Accuracy</span>
                    <span className="font-medium">{model.accuracy.toFixed(1)}%</span>
                  </div>
                  <Progress value={model.accuracy} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    Last trained: {model.lastTrained.toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Real-Time AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-400" />
            Live AI Insights & Recommendations
          </CardTitle>
          <p className="text-muted-foreground">
            AI-generated insights with actionable recommendations for vendor operations
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {insights.map((insight) => (
            <Card key={insight.id} className={`border-l-4 ${getImpactColor(insight.impact)}`}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-start gap-3">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${getImpactColor(insight.impact)} bg-opacity-20`}>
                      {insight.type === 'prediction' && <TrendingUp className="h-4 w-4" />}
                      {insight.type === 'optimization' && <Target className="h-4 w-4" />}
                      {insight.type === 'recommendation' && <CheckCircle className="h-4 w-4" />}
                      {insight.type === 'alert' && <AlertTriangle className="h-4 w-4" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{insight.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <span>Confidence: {insight.confidence}%</span>
                        <span className={getImpactColor(insight.impact)}>
                          Impact: {insight.impact.toUpperCase()}
                        </span>
                        <span>{insight.timestamp.toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                  {insight.actionable && (
                    <Button
                      onClick={() => handleAIAction(insight)}
                      disabled={isProcessing}
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Zap className="h-3 w-3 mr-1" />
                      Take Action
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Advanced Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-400">
              <Globe className="h-5 w-5" />
              Multi-Language AI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Real-time translation and cultural adaptation for seamless global communication
            </p>
            <Badge variant="outline" className="border-blue-400 text-blue-400">
              47 Languages Supported
            </Badge>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-blue-500/10 border-green-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-400">
              <Eye className="h-5 w-5" />
              Computer Vision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Automatic damage assessment and quality verification from job site photos
            </p>
            <Badge variant="outline" className="border-green-400 text-green-400">
              95.3% Accuracy
            </Badge>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-400">
              <Mic className="h-5 w-5" />
              Voice Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Voice-activated commands and intelligent speech-to-text for field operations
            </p>
            <Badge variant="outline" className="border-purple-400 text-purple-400">
              Natural Language Processing
            </Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdvancedAIFeatures;