
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  Eye, 
  Mic, 
  MessageSquare,
  Image,
  FileText,
  Zap,
  Camera,
  Bot,
  Sparkles
} from 'lucide-react';

interface AIFeature {
  id: string;
  name: string;
  category: 'vision' | 'nlp' | 'speech' | 'automation';
  status: 'active' | 'beta' | 'coming_soon';
  description: string;
  capabilities: string[];
  usageCount: number;
  accuracy: number;
}

const AdvancedAIFeatures: React.FC = () => {
  const [aiFeatures, setAiFeatures] = useState<AIFeature[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAIFeatures();
  }, []);

  const fetchAIFeatures = async () => {
    const mockFeatures: AIFeature[] = [
      {
        id: '1',
        name: 'Computer Vision Inspector',
        category: 'vision',
        status: 'active',
        description: 'AI-powered visual inspection and damage assessment',
        capabilities: ['Damage detection', 'Equipment health analysis', 'Safety compliance checks'],
        usageCount: 1247,
        accuracy: 96.8
      },
      {
        id: '2',
        name: 'Natural Language Query',
        category: 'nlp',
        status: 'active',
        description: 'Ask questions about maintenance data in plain English',
        capabilities: ['Data queries', 'Report generation', 'Trend analysis'],
        usageCount: 892,
        accuracy: 94.2
      },
      {
        id: '3',
        name: 'Voice Command Center',
        category: 'speech',
        status: 'beta',
        description: 'Voice-activated maintenance operations and reporting',
        capabilities: ['Voice work orders', 'Hands-free reporting', 'Audio transcription'],
        usageCount: 234,
        accuracy: 89.5
      },
      {
        id: '4',
        name: 'Smart Document Analysis',
        category: 'nlp',
        status: 'active',
        description: 'Automatically extract insights from maintenance documents',
        capabilities: ['Document classification', 'Key information extraction', 'Compliance checking'],
        usageCount: 567,
        accuracy: 92.3
      },
      {
        id: '5',
        name: 'Autonomous Task Execution',
        category: 'automation',
        status: 'beta',
        description: 'AI agents that can execute maintenance tasks automatically',
        capabilities: ['Smart scheduling', 'Resource allocation', 'Workflow optimization'],
        usageCount: 123,
        accuracy: 87.9
      },
      {
        id: '6',
        name: 'Predictive Image Analysis',
        category: 'vision',
        status: 'coming_soon',
        description: 'Predict equipment failures from visual patterns',
        capabilities: ['Thermal analysis', 'Wear pattern detection', 'Corrosion assessment'],
        usageCount: 0,
        accuracy: 0
      }
    ];

    setAiFeatures(mockFeatures);
    setIsLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-300 border-green-500/50';
      case 'beta': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'coming_soon': return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'vision': return <Eye className="h-5 w-5" />;
      case 'nlp': return <MessageSquare className="h-5 w-5" />;
      case 'speech': return <Mic className="h-5 w-5" />;
      case 'automation': return <Bot className="h-5 w-5" />;
      default: return <Brain className="h-5 w-5" />;
    }
  };

  const filterFeaturesByCategory = (category: string) => {
    return aiFeatures.filter(feature => feature.category === category);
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
      {/* AI Features Overview */}
      <Card className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-purple-400" />
            Advanced AI Features
          </CardTitle>
          <p className="text-purple-200">Next-generation AI capabilities for intelligent maintenance</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Brain className="h-6 w-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-400">
                {aiFeatures.filter(f => f.status === 'active').length}
              </div>
              <div className="text-sm text-gray-300">Active Features</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Zap className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-400">
                {aiFeatures.reduce((acc, f) => acc + f.usageCount, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-300">AI Operations</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Eye className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">
                {Math.round(aiFeatures.filter(f => f.accuracy > 0).reduce((acc, f) => acc + f.accuracy, 0) / aiFeatures.filter(f => f.accuracy > 0).length)}%
              </div>
              <div className="text-sm text-gray-300">Avg Accuracy</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Bot className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-400">
                {aiFeatures.filter(f => f.status === 'beta').length}
              </div>
              <div className="text-sm text-gray-300">Beta Features</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Features by Category */}
      <Tabs defaultValue="vision" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800/50">
          <TabsTrigger value="vision" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Computer Vision
          </TabsTrigger>
          <TabsTrigger value="nlp" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Natural Language
          </TabsTrigger>
          <TabsTrigger value="speech" className="flex items-center gap-2">
            <Mic className="h-4 w-4" />
            Speech AI
          </TabsTrigger>
          <TabsTrigger value="automation" className="flex items-center gap-2">
            <Bot className="h-4 w-4" />
            AI Automation
          </TabsTrigger>
        </TabsList>

        {['vision', 'nlp', 'speech', 'automation'].map((category) => (
          <TabsContent key={category} value={category} className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filterFeaturesByCategory(category).map((feature) => (
                <Card key={feature.id} className="bg-gray-900/95 border-gray-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-800/60 rounded-lg">
                          {getCategoryIcon(feature.category)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{feature.name}</h3>
                          <p className="text-sm text-gray-300">{feature.description}</p>
                        </div>
                      </div>
                      <Badge className={`border ${getStatusColor(feature.status)}`}>
                        {feature.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>

                    {/* Capabilities */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-white mb-2">Capabilities:</h4>
                      <div className="space-y-1">
                        {feature.capabilities.map((capability, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                            <Zap className="h-3 w-3 text-purple-400" />
                            {capability}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stats */}
                    {feature.status !== 'coming_soon' && (
                      <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                        <div>Usage: {feature.usageCount.toLocaleString()}</div>
                        <div>Accuracy: {feature.accuracy}%</div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2">
                      {feature.status === 'active' ? (
                        <>
                          <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                            <Zap className="h-4 w-4 mr-2" />
                            Use Feature
                          </Button>
                          <Button size="sm" variant="outline">
                            Settings
                          </Button>
                        </>
                      ) : feature.status === 'beta' ? (
                        <>
                          <Button size="sm" variant="outline" className="border-yellow-400 text-yellow-400">
                            <Eye className="h-4 w-4 mr-2" />
                            Try Beta
                          </Button>
                          <Button size="sm" variant="outline">
                            Feedback
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" variant="outline" disabled>
                          Coming Soon
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* AI Demo/Testing Area */}
      <Card className="bg-gray-900/95 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white">AI Feature Testing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="h-20 flex flex-col items-center justify-center bg-blue-600 hover:bg-blue-700">
              <Camera className="h-6 w-6 mb-2" />
              <span>Vision Test</span>
            </Button>
            <Button className="h-20 flex flex-col items-center justify-center bg-green-600 hover:bg-green-700">
              <MessageSquare className="h-6 w-6 mb-2" />
              <span>NLP Query</span>
            </Button>
            <Button className="h-20 flex flex-col items-center justify-center bg-purple-600 hover:bg-purple-700">
              <Mic className="h-6 w-6 mb-2" />
              <span>Voice Command</span>
            </Button>
            <Button className="h-20 flex flex-col items-center justify-center bg-orange-600 hover:bg-orange-700">
              <Bot className="h-6 w-6 mb-2" />
              <span>AI Agent</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedAIFeatures;
