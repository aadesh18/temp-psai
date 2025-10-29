
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Zap, Route, Clock, DollarSign } from 'lucide-react';
import { MaintenanceRequest } from '@/types';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { VendorLocation } from '@/components/maintenance/vendor-ecosystem/types';

interface AISchedulingPanelProps {
  workOrders: MaintenanceRequest[];
  teamMembers: MaintenanceTeamMember[];
  vendors: VendorLocation[];
  autoPilotMode: boolean;
  onScheduleOptimization: (suggestions: any[]) => void;
}

interface OptimizationSuggestion {
  id: string;
  type: 'route' | 'batch' | 'reassign' | 'schedule';
  title: string;
  description: string;
  impact: string;
  savings: number;
  confidence: number;
}

const AISchedulingPanel: React.FC<AISchedulingPanelProps> = ({
  workOrders,
  teamMembers,
  vendors,
  autoPilotMode,
  onScheduleOptimization
}) => {
  const [suggestions, setSuggestions] = useState<OptimizationSuggestion[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (autoPilotMode) {
      generateOptimizationSuggestions();
    }
  }, [workOrders, teamMembers, autoPilotMode]);

  const generateOptimizationSuggestions = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const newSuggestions: OptimizationSuggestion[] = [];

      // Route Optimization
      const routeOptimization = analyzeRouteOptimization();
      if (routeOptimization) newSuggestions.push(routeOptimization);

      // Task Batching
      const batchingSuggestion = analyzeTaskBatching();
      if (batchingSuggestion) newSuggestions.push(batchingSuggestion);

      // Resource Reallocation
      const reallocationSuggestion = analyzeResourceReallocation();
      if (reallocationSuggestion) newSuggestions.push(reallocationSuggestion);

      // Schedule Optimization
      const scheduleSuggestion = analyzeScheduleOptimization();
      if (scheduleSuggestion) newSuggestions.push(scheduleSuggestion);

      setSuggestions(newSuggestions);
      setIsAnalyzing(false);
    }, 2000);
  };

  const analyzeRouteOptimization = (): OptimizationSuggestion | null => {
    const scheduledTasks = workOrders.filter(wo => wo.status === 'scheduled');
    if (scheduledTasks.length < 3) return null;

    return {
      id: 'route-opt-1',
      type: 'route',
      title: 'Optimize Travel Routes',
      description: `Reorder ${scheduledTasks.length} scheduled tasks to reduce travel time by 35%`,
      impact: '2.5 hours saved',
      savings: 180,
      confidence: 92
    };
  };

  const analyzeTaskBatching = (): OptimizationSuggestion | null => {
    const pendingTasks = workOrders.filter(wo => wo.status === 'pending');
    const sameCategoryTasks = pendingTasks.filter(wo => wo.category === 'HVAC');
    
    if (sameCategoryTasks.length < 2) return null;

    return {
      id: 'batch-1',
      type: 'batch',
      title: 'Batch HVAC Tasks',
      description: `Group ${sameCategoryTasks.length} HVAC tasks for specialist efficiency`,
      impact: '40% faster completion',
      savings: 320,
      confidence: 88
    };
  };

  const analyzeResourceReallocation = (): OptimizationSuggestion | null => {
    // Use correct status values from the enum
    const overloadedMembers = teamMembers.filter(tm => tm.status === 'on_job');
    const availableMembers = teamMembers.filter(tm => tm.status === 'available');
    
    if (overloadedMembers.length === 0 || availableMembers.length === 0) return null;

    return {
      id: 'realloc-1',
      type: 'reassign',
      title: 'Balance Workload',
      description: `Redistribute tasks from ${overloadedMembers.length} busy to ${availableMembers.length} available team members`,
      impact: 'Reduce overtime by 60%',
      savings: 450,
      confidence: 85
    };
  };

  const analyzeScheduleOptimization = (): OptimizationSuggestion | null => {
    const urgentTasks = workOrders.filter(wo => wo.priority === 'urgent' && wo.status === 'pending');
    if (urgentTasks.length === 0) return null;

    return {
      id: 'schedule-1',
      type: 'schedule',
      title: 'Prioritize Urgent Tasks',
      description: `Fast-track ${urgentTasks.length} urgent tasks to prevent escalation`,
      impact: 'Avoid 2 emergencies',
      savings: 800,
      confidence: 95
    };
  };

  const applySuggestion = (suggestion: OptimizationSuggestion) => {
    console.log('Applying suggestion:', suggestion);
    onScheduleOptimization([suggestion]);
    
    // Remove applied suggestion
    setSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'route': return Route;
      case 'batch': return Zap;
      case 'reassign': return Brain;
      case 'schedule': return Clock;
      default: return Brain;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'route': return 'bg-blue-500';
      case 'batch': return 'bg-green-500';
      case 'reassign': return 'bg-purple-500';
      case 'schedule': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card className="bg-card/50 backdrop-blur-xl border border-red-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Brain className="h-5 w-5 text-blue-400" />
          AI Scheduling Engine
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Analysis Status */}
        {isAnalyzing && (
          <div className="flex items-center gap-2 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <Brain className="h-4 w-4 text-blue-400 animate-pulse" />
            <span className="text-sm text-blue-300">Analyzing schedule optimization opportunities...</span>
          </div>
        )}

        {/* Optimization Suggestions */}
        {suggestions.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-300">Smart Suggestions</h4>
            {suggestions.map((suggestion) => {
              const Icon = getTypeIcon(suggestion.type);
              return (
                <div key={suggestion.id} className="p-3 bg-gray-700/30 rounded-lg border border-gray-600/30">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`p-1 rounded ${getTypeColor(suggestion.type)}`}>
                          <Icon className="h-3 w-3 text-foreground" />
                        </div>
                        <span className="text-sm font-medium text-foreground">{suggestion.title}</span>
                        <Badge variant="secondary" className="text-xs">
                          {suggestion.confidence}% confidence
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-2">{suggestion.description}</p>
                      
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-green-400">{suggestion.impact}</span>
                        <div className="flex items-center gap-1 text-green-400">
                          <DollarSign className="h-3 w-3" />
                          <span>${suggestion.savings} saved</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      size="sm"
                      onClick={() => applySuggestion(suggestion)}
                      className="bg-blue-600 hover:bg-blue-700 text-foreground"
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Manual Analysis */}
        {!autoPilotMode && (
          <Button
            onClick={generateOptimizationSuggestions}
            disabled={isAnalyzing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-foreground"
          >
            <Brain className="h-4 w-4 mr-2" />
            {isAnalyzing ? 'Analyzing...' : 'Analyze Schedule'}
          </Button>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-600/30">
          <div className="text-center">
            <div className="text-lg font-bold text-green-400">
              {suggestions.reduce((sum, s) => sum + s.savings, 0)}
            </div>
            <div className="text-xs text-muted-foreground">Potential Savings</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-400">
              {suggestions.length}
            </div>
            <div className="text-xs text-muted-foreground">Opportunities</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AISchedulingPanel;
