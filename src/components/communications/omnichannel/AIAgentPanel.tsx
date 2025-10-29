import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Bot,
  Brain,
  Globe,
  Heart,
  Shield,
  BookOpen,
  Zap,
  TrendingUp,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import { AIAgentInteraction } from '@/types/communication';

interface AIAgentPanelProps {
  interactions: AIAgentInteraction[];
  onTriggerAgent: (agentType: string, data: any) => void;
  isProcessing: boolean;
}

const AIAgentPanel: React.FC<AIAgentPanelProps> = ({
  interactions,
  onTriggerAgent,
  isProcessing
}) => {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [agentStats, setAgentStats] = useState<Record<string, any>>({});

  const agents = [
    {
      id: 'triage',
      name: 'Triage Agent',
      description: 'Instantly categorizes and routes messages based on urgency and content',
      icon: <Zap className="h-5 w-5" />,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      capabilities: ['Message categorization', 'Urgency detection', 'Auto-routing', 'Priority assignment']
    },
    {
      id: 'translation',
      name: 'Translation Agent',
      description: 'Real-time multi-language support with cultural context adaptation',
      icon: <Globe className="h-5 w-5" />,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      capabilities: ['Multi-language translation', 'Cultural context', 'Language detection', 'Localization']
    },
    {
      id: 'sentiment',
      name: 'Sentiment Agent',
      description: 'Detects emotional tone and escalates accordingly for better service',
      icon: <Heart className="h-5 w-5" />,
      color: 'text-pink-500',
      bgColor: 'bg-pink-500/10',
      capabilities: ['Emotion detection', 'Sentiment analysis', 'Escalation triggers', 'Mood tracking']
    },
    {
      id: 'compliance',
      name: 'Compliance Agent',
      description: 'Ensures all communications meet regulatory and legal requirements',
      icon: <Shield className="h-5 w-5" />,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      capabilities: ['Regulatory compliance', 'Legal requirements', 'Policy enforcement', 'Audit trails']
    },
    {
      id: 'knowledge',
      name: 'Knowledge Agent',
      description: 'Provides instant answers from property documentation and knowledge base',
      icon: <BookOpen className="h-5 w-5" />,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      capabilities: ['Knowledge retrieval', 'Document search', 'Instant answers', 'Context awareness']
    }
  ];

  useEffect(() => {
    // Calculate agent statistics
    const stats = agents.reduce((acc, agent) => {
      const agentInteractions = interactions.filter(i => i.agentType === agent.id);
      const totalInteractions = agentInteractions.length;
      const avgConfidence = agentInteractions.reduce((sum, i) => sum + (i.confidenceScore || 0), 0) / totalInteractions || 0;
      const avgProcessingTime = agentInteractions.reduce((sum, i) => sum + (i.processingTimeMs || 0), 0) / totalInteractions || 0;
      const recentInteractions = agentInteractions.filter(i => 
        new Date(i.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
      ).length;

      acc[agent.id] = {
        totalInteractions,
        avgConfidence: Math.round(avgConfidence * 100),
        avgProcessingTime: Math.round(avgProcessingTime),
        recentInteractions,
        isActive: recentInteractions > 0
      };
      
      return acc;
    }, {} as Record<string, any>);

    setAgentStats(stats);
  }, [interactions]);

  const getInteractionTypeIcon = (type: string) => {
    switch (type) {
      case 'analysis': return <Brain className="h-3 w-3" />;
      case 'response_generation': return <MessageSquare className="h-3 w-3" />;
      case 'routing': return <TrendingUp className="h-3 w-3" />;
      case 'escalation': return <AlertTriangle className="h-3 w-3" />;
      default: return <Bot className="h-3 w-3" />;
    }
  };

  const recentInteractions = interactions
    .filter(i => new Date(i.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            AI Agent Command Center
          </h2>
          <p className="text-muted-foreground">Intelligent agents working 24/7 to enhance communication</p>
        </div>
        <Badge variant="outline" className="border-primary text-primary">
          <Sparkles className="h-3 w-3 mr-1" />
          {interactions.filter(i => new Date(i.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)).length} actions today
        </Badge>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Interactions</p>
                <p className="text-2xl font-bold">{interactions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
                <p className="text-2xl font-bold">
                  {Math.round(interactions.reduce((sum, i) => sum + (i.processingTimeMs || 0), 0) / interactions.length || 0)}ms
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold">
                  {Math.round((interactions.filter(i => (i.confidenceScore || 0) > 0.8).length / interactions.length) * 100) || 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map(agent => {
          const stats = agentStats[agent.id] || {};
          
          return (
            <Card 
              key={agent.id} 
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedAgent === agent.id ? 'ring-2 ring-primary' : ''
              } ${stats.isActive ? 'border-l-4 border-l-green-500' : ''}`}
              onClick={() => setSelectedAgent(selectedAgent === agent.id ? null : agent.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${agent.bgColor}`}>
                    <div className={agent.color}>{agent.icon}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {stats.isActive && (
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    )}
                    {isProcessing && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    )}
                  </div>
                </div>
                <CardTitle className="text-lg">{agent.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{agent.description}</p>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Interactions</p>
                      <p className="font-semibold">{stats.totalInteractions || 0}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Confidence</p>
                      <p className="font-semibold">{stats.avgConfidence || 0}%</p>
                    </div>
                  </div>

                  {/* Confidence Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Performance</span>
                      <span>{stats.avgConfidence || 0}%</span>
                    </div>
                    <Progress value={stats.avgConfidence || 0} className="h-2" />
                  </div>

                  {/* Capabilities */}
                  {selectedAgent === agent.id && (
                    <div className="space-y-2 border-t pt-3">
                      <p className="text-sm font-medium">Capabilities:</p>
                      <div className="space-y-1">
                        {agent.capabilities.map((capability, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs mr-1">
                            {capability}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button 
                        size="sm" 
                        className="w-full mt-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTriggerAgent(agent.id, {});
                        }}
                        disabled={isProcessing}
                      >
                        <Zap className="h-3 w-3 mr-1" />
                        Trigger Agent
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Interactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent AI Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentInteractions.length > 0 ? (
            <div className="space-y-3">
              {recentInteractions.map(interaction => (
                <div key={interaction.id} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      {agents.find(a => a.id === interaction.agentType)?.icon}
                      <span className="font-medium capitalize">{interaction.agentType} Agent</span>
                    </div>
                    <Badge variant="outline">
                      {getInteractionTypeIcon(interaction.interactionType)}
                      <span className="ml-1 capitalize">{interaction.interactionType.replace('_', ' ')}</span>
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    {interaction.confidenceScore && (
                      <span>{Math.round(interaction.confidenceScore * 100)}% confidence</span>
                    )}
                    {interaction.processingTimeMs && (
                      <span>{interaction.processingTimeMs}ms</span>
                    )}
                    <span>{new Date(interaction.createdAt).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Bot className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No recent AI interactions</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AIAgentPanel;