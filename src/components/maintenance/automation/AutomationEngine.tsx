
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Zap, 
  Settings, 
  Clock, 
  Bot, 
  Workflow,
  AlertTriangle,
  CheckCircle2,
  Play,
  Pause,
  Activity
} from 'lucide-react';

interface AutomationRule {
  id: string;
  name: string;
  description: string;
  type: 'preventive' | 'reactive' | 'predictive' | 'emergency';
  isActive: boolean;
  trigger: {
    type: 'schedule' | 'condition' | 'sensor' | 'manual';
    config: any;
  };
  actions: {
    type: 'create_work_order' | 'notify_team' | 'dispatch_vendor' | 'escalate';
    config: any;
  }[];
  lastTriggered?: string;
  executionCount: number;
  successRate: number;
}

const AutomationEngine: React.FC = () => {
  const [automationRules, setAutomationRules] = useState<AutomationRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRule, setSelectedRule] = useState<AutomationRule | null>(null);

  useEffect(() => {
    fetchAutomationRules();
  }, []);

  const fetchAutomationRules = async () => {
    // Simulate API call
    const mockRules: AutomationRule[] = [
      {
        id: '1',
        name: 'HVAC Preventive Maintenance',
        description: 'Automatically create HVAC maintenance work orders every 90 days',
        type: 'preventive',
        isActive: true,
        trigger: {
          type: 'schedule',
          config: { interval: '90d', lastRun: '2024-02-15' }
        },
        actions: [
          {
            type: 'create_work_order',
            config: { category: 'hvac', priority: 'medium', template: 'hvac_maintenance' }
          },
          {
            type: 'notify_team',
            config: { teams: ['maintenance'], channels: ['email', 'push'] }
          }
        ],
        lastTriggered: '2024-03-15T10:30:00Z',
        executionCount: 12,
        successRate: 95.8
      },
      {
        id: '2',
        name: 'Emergency Response Dispatcher',
        description: 'Auto-dispatch emergency work orders to nearest available technician',
        type: 'emergency',
        isActive: true,
        trigger: {
          type: 'condition',
          config: { priority: 'urgent', category: 'emergency' }
        },
        actions: [
          {
            type: 'dispatch_vendor',
            config: { criteria: 'nearest_available', timeout: '15m' }
          },
          {
            type: 'notify_team',
            config: { teams: ['management'], channels: ['sms', 'push'] }
          },
          {
            type: 'escalate',
            config: { delay: '30m', escalateToRole: 'manager' }
          }
        ],
        lastTriggered: '2024-03-20T14:45:00Z',
        executionCount: 8,
        successRate: 87.5
      },
      {
        id: '3',
        name: 'Predictive Equipment Failure',
        description: 'Create work orders when equipment sensors indicate potential failure',
        type: 'predictive',
        isActive: true,
        trigger: {
          type: 'sensor',
          config: { sensors: ['temperature', 'vibration'], threshold: 85 }
        },
        actions: [
          {
            type: 'create_work_order',
            config: { category: 'inspection', priority: 'high' }
          },
          {
            type: 'notify_team',
            config: { teams: ['maintenance', 'management'], channels: ['email'] }
          }
        ],
        lastTriggered: '2024-03-18T08:15:00Z',
        executionCount: 3,
        successRate: 100
      },
      {
        id: '4',
        name: 'Overdue Task Escalation',
        description: 'Automatically escalate tasks that are overdue by more than 24 hours',
        type: 'reactive',
        isActive: true,
        trigger: {
          type: 'condition',
          config: { overdueDuration: '24h', status: 'in_progress' }
        },
        actions: [
          {
            type: 'escalate',
            config: { escalateToRole: 'supervisor' }
          },
          {
            type: 'notify_team',
            config: { teams: ['management'], channels: ['email', 'sms'] }
          }
        ],
        lastTriggered: '2024-03-19T16:20:00Z',
        executionCount: 5,
        successRate: 80
      }
    ];

    setAutomationRules(mockRules);
    setIsLoading(false);
  };

  const toggleRule = (ruleId: string) => {
    setAutomationRules(prev => 
      prev.map(rule => 
        rule.id === ruleId 
          ? { ...rule, isActive: !rule.isActive }
          : rule
      )
    );
  };

  const getTypeColor = (type: string) => {
    const colors = {
      preventive: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
      reactive: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
      predictive: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
      emergency: 'bg-red-500/20 text-red-300 border-red-500/50'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
  };

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 95) return 'text-green-400';
    if (rate >= 85) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Automation Overview */}
      <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Bot className="h-6 w-6 text-blue-400" />
            Automation Engine
          </CardTitle>
          <p className="text-blue-200">Intelligent automation rules for maintenance operations</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Workflow className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-400">
                {automationRules.filter(r => r.isActive).length}
              </div>
              <div className="text-sm text-gray-300">Active Rules</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Activity className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">
                {automationRules.reduce((acc, r) => acc + r.executionCount, 0)}
              </div>
              <div className="text-sm text-gray-300">Total Executions</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-400">
                {Math.round(automationRules.reduce((acc, r) => acc + r.successRate, 0) / automationRules.length)}%
              </div>
              <div className="text-sm text-gray-300">Avg Success Rate</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-400">24/7</div>
              <div className="text-sm text-gray-300">Monitoring</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Automation Rules */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings className="h-5 w-5 text-purple-500" />
          Automation Rules
        </h2>

        {automationRules.map((rule) => (
          <Card key={rule.id} className="bg-gray-900/95 border-gray-700/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{rule.name}</h3>
                    <Badge className={`border ${getTypeColor(rule.type)}`}>
                      {rule.type.toUpperCase()}
                    </Badge>
                    <Switch
                      checked={rule.isActive}
                      onCheckedChange={() => toggleRule(rule.id)}
                    />
                  </div>
                  <p className="text-gray-300 text-sm mb-3">{rule.description}</p>
                  
                  <div className="flex items-center gap-6 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Activity className="h-4 w-4" />
                      Executions: {rule.executionCount}
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4" />
                      Success Rate: <span className={getSuccessRateColor(rule.successRate)}>{rule.successRate}%</span>
                    </div>
                    {rule.lastTriggered && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Last: {new Date(rule.lastTriggered).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {rule.isActive ? (
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
                      <Play className="h-3 w-3 mr-1" />
                      Active
                    </Badge>
                  ) : (
                    <Badge className="bg-gray-500/20 text-gray-300 border-gray-500/50">
                      <Pause className="h-3 w-3 mr-1" />
                      Paused
                    </Badge>
                  )}
                </div>
              </div>

              {/* Trigger Configuration */}
              <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                <h4 className="text-white font-medium mb-2">Trigger Configuration:</h4>
                <div className="text-sm text-gray-300">
                  <strong>Type:</strong> {rule.trigger.type} | 
                  <strong> Config:</strong> {JSON.stringify(rule.trigger.config, null, 0)}
                </div>
              </div>

              {/* Actions */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <h4 className="text-blue-300 font-medium mb-2">Automated Actions:</h4>
                <div className="space-y-2">
                  {rule.actions.map((action, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <Zap className="h-4 w-4 text-yellow-400" />
                      <span className="text-gray-300">
                        <strong>{action.type.replace('_', ' ').toUpperCase()}:</strong>{' '}
                        {Object.entries(action.config).map(([key, value]) => 
                          `${key}: ${value}`
                        ).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Edit Rule
                  </Button>
                  <Button size="sm" variant="outline">
                    View Logs
                  </Button>
                  <Button size="sm" variant="outline">
                    Test Run
                  </Button>
                </div>
                
                <div className="text-sm text-gray-400">
                  Rule ID: {rule.id}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="bg-gray-900/95 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Zap className="h-4 w-4 mr-2" />
              Create New Rule
            </Button>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Import Rules
            </Button>
            <Button variant="outline">
              <Activity className="h-4 w-4 mr-2" />
              View All Logs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AutomationEngine;
