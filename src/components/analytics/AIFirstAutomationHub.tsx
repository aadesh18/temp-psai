import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  Bot, 
  Calendar,
  Eye,
  Mic,
  Settings,
  TrendingUp,
  Activity,
  Zap
} from 'lucide-react';
import AIDecisionEngine from './AIDecisionEngine';
import PredictiveMaintenanceScheduler from './PredictiveMaintenanceScheduler';
import ComputerVisionDiagnosis from './ComputerVisionDiagnosis';
import VoiceFirstOperations from './VoiceFirstOperations';
import MLOptimizationEngine from './MLOptimizationEngine';

const AIFirstAutomationHub: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('decisions');

  // Mock AI automation metrics
  const automationMetrics = {
    aiDecisionsMade: 2847,
    automationAccuracy: 94.2,
    predictiveMaintenanceScheduled: 156,
    voiceCommandsProcessed: 1284,
    mlOptimizationsCompleted: 73
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI-First Automation & Predictive Intelligence
          </CardTitle>
          <p className="text-white/60">
            Advanced AI decision-making, predictive maintenance, computer vision, and voice-first operations
          </p>
        </CardHeader>
      </Card>

      {/* Key AI Automation Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">AI Decisions</p>
                <p className="text-2xl font-bold text-white">{automationMetrics.aiDecisionsMade.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Bot className="h-4 w-4 text-blue-400" />
                  <span className="text-blue-400 text-sm">Today</span>
                </div>
              </div>
              <Brain className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Accuracy Rate</p>
                <p className="text-2xl font-bold text-white">{automationMetrics.automationAccuracy}%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">Excellent</span>
                </div>
              </div>
              <Activity className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Predictive Schedules</p>
                <p className="text-2xl font-bold text-white">{automationMetrics.predictiveMaintenanceScheduled}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Calendar className="h-4 w-4 text-purple-400" />
                  <span className="text-purple-400 text-sm">This Week</span>
                </div>
              </div>
              <Calendar className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Voice Commands</p>
                <p className="text-2xl font-bold text-white">{automationMetrics.voiceCommandsProcessed.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Mic className="h-4 w-4 text-orange-400" />
                  <span className="text-orange-400 text-sm">Active</span>
                </div>
              </div>
              <Mic className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">ML Optimizations</p>
                <p className="text-2xl font-bold text-white">{automationMetrics.mlOptimizationsCompleted}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Zap className="h-4 w-4 text-yellow-400" />
                  <span className="text-yellow-400 text-sm">Running</span>
                </div>
              </div>
              <Settings className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main AI Automation Tabs */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-5 bg-white/10">
              <TabsTrigger value="decisions" className="data-[state=active]:bg-blue-600">
                <Brain className="h-4 w-4 mr-2" />
                AI Decisions
              </TabsTrigger>
              <TabsTrigger value="predictive" className="data-[state=active]:bg-purple-600">
                <Calendar className="h-4 w-4 mr-2" />
                Predictive Maintenance
              </TabsTrigger>
              <TabsTrigger value="computer-vision" className="data-[state=active]:bg-green-600">
                <Eye className="h-4 w-4 mr-2" />
                Computer Vision
              </TabsTrigger>
              <TabsTrigger value="voice" className="data-[state=active]:bg-orange-600">
                <Mic className="h-4 w-4 mr-2" />
                Voice Operations
              </TabsTrigger>
              <TabsTrigger value="ml-optimization" className="data-[state=active]:bg-yellow-600">
                <Settings className="h-4 w-4 mr-2" />
                ML Optimization
              </TabsTrigger>
            </TabsList>

            <TabsContent value="decisions" className="mt-6">
              <AIDecisionEngine />
            </TabsContent>

            <TabsContent value="predictive" className="mt-6">
              <PredictiveMaintenanceScheduler />
            </TabsContent>

            <TabsContent value="computer-vision" className="mt-6">
              <ComputerVisionDiagnosis />
            </TabsContent>

            <TabsContent value="voice" className="mt-6">
              <VoiceFirstOperations />
            </TabsContent>

            <TabsContent value="ml-optimization" className="mt-6">
              <MLOptimizationEngine />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIFirstAutomationHub;