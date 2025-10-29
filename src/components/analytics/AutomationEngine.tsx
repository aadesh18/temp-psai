import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { 
  Bot, 
  Zap, 
  Clock,
  CheckCircle,
  AlertTriangle,
  Settings,
  Play,
  Pause,
  TrendingUp,
  Users,
  Wrench,
  Bell
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AutomationRule {
  id: string;
  name: string;
  type: 'pattern_detection' | 'vendor_alert' | 'cost_threshold' | 'maintenance_trigger';
  enabled: boolean;
  triggerCount: number;
  lastTriggered?: string;
  conditions: {
    threshold: number;
    timeframe: string;
    severity: string;
  };
  actions: string[];
}

const AutomationEngine: React.FC = () => {
  const { toast } = useToast();
  const [rules, setRules] = useState<AutomationRule[]>([
    {
      id: '1',
      name: 'High-Cost Pattern Alert',
      type: 'pattern_detection',
      enabled: true,
      triggerCount: 23,
      lastTriggered: '2024-01-04T10:30:00Z',
      conditions: { threshold: 5000, timeframe: '7d', severity: 'high' },
      actions: ['Create Work Order', 'Notify Manager', 'Vendor Escalation']
    },
    {
      id: '2', 
      name: 'Vendor Performance Drop',
      type: 'vendor_alert',
      enabled: true,
      triggerCount: 8,
      lastTriggered: '2024-01-03T15:45:00Z',
      conditions: { threshold: 3, timeframe: '30d', severity: 'medium' },
      actions: ['Performance Review', 'Manager Alert']
    },
    {
      id: '3',
      name: 'Emergency Maintenance Trigger',
      type: 'maintenance_trigger', 
      enabled: false,
      triggerCount: 12,
      conditions: { threshold: 1, timeframe: '1d', severity: 'critical' },
      actions: ['Emergency Dispatch', 'All-Hands Alert', 'Insurance Notification']
    },
    {
      id: '4',
      name: 'Cost Threshold Breach',
      type: 'cost_threshold',
      enabled: true,
      triggerCount: 5,
      lastTriggered: '2024-01-02T09:15:00Z',
      conditions: { threshold: 10000, timeframe: '30d', severity: 'high' },
      actions: ['Budget Alert', 'Executive Report', 'Spend Analysis']
    }
  ]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [automationStats, setAutomationStats] = useState({
    totalRules: 4,
    activeRules: 3,
    triggersToday: 7,
    costSaved: 45600,
    efficiency: 87
  });

  const toggleRule = (ruleId: string) => {
    setRules(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
    ));
    toast({
      title: "Automation Rule Updated",
      description: "Rule status has been changed successfully."
    });
  };

  const runAutomation = async () => {
    setIsProcessing(true);
    // Simulate automation processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    
    toast({
      title: "Automation Executed",
      description: "All active rules have been processed successfully."
    });
  };

  const getRuleTypeIcon = (type: string) => {
    switch (type) {
      case 'pattern_detection': return <TrendingUp className="h-4 w-4" />;
      case 'vendor_alert': return <Users className="h-4 w-4" />;
      case 'maintenance_trigger': return <Wrench className="h-4 w-4" />;
      case 'cost_threshold': return <AlertTriangle className="h-4 w-4" />;
      default: return <Bot className="h-4 w-4" />;
    }
  };

  const getRuleTypeColor = (type: string) => {
    switch (type) {
      case 'pattern_detection': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'vendor_alert': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'maintenance_trigger': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'cost_threshold': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            Automation Engine
          </h3>
          <p className="text-muted-foreground">Intelligent workflow automation and real-time responses</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={runAutomation} disabled={isProcessing}>
            {isProcessing ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
            {isProcessing ? 'Processing...' : 'Run Now'}
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Rules</p>
                <p className="text-2xl font-bold text-foreground">{automationStats.totalRules}</p>
              </div>
              <Bot className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Rules</p>
                <p className="text-2xl font-bold text-foreground">{automationStats.activeRules}</p>
              </div>
              <Zap className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Triggers Today</p>
                <p className="text-2xl font-bold text-foreground">{automationStats.triggersToday}</p>
              </div>
              <Bell className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cost Saved</p>
                <p className="text-2xl font-bold text-foreground">${automationStats.costSaved.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 border-indigo-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Efficiency</p>
                <p className="text-2xl font-bold text-foreground">{automationStats.efficiency}%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-indigo-400" />
            </div>
            <Progress value={automationStats.efficiency} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Automation Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Automation Rules
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {rules.map(rule => (
              <div key={rule.id} className="flex items-center justify-between p-4 bg-accent/20 rounded-lg border">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`p-2 rounded-full ${getRuleTypeColor(rule.type)}`}>
                    {getRuleTypeIcon(rule.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">{rule.name}</h4>
                      <Badge variant={rule.enabled ? 'default' : 'secondary'}>
                        {rule.enabled ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Threshold: {rule.conditions.threshold} | {rule.conditions.timeframe} | {rule.conditions.severity}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Triggered: {rule.triggerCount}x
                      </span>
                      {rule.lastTriggered && (
                        <span>Last: {new Date(rule.lastTriggered).toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">Actions:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {rule.actions.slice(0, 2).map((action, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {action}
                        </Badge>
                      ))}
                      {rule.actions.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{rule.actions.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <Switch
                    checked={rule.enabled}
                    onCheckedChange={() => toggleRule(rule.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Automation Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { time: '10:30 AM', action: 'High-Cost Pattern Alert triggered', type: 'alert', status: 'completed' },
              { time: '09:45 AM', action: 'Vendor Performance Review initiated', type: 'review', status: 'in_progress' },
              { time: '08:15 AM', action: 'Emergency Maintenance Dispatch completed', type: 'dispatch', status: 'completed' },
              { time: '07:30 AM', action: 'Cost Threshold Breach notification sent', type: 'notification', status: 'completed' },
              { time: '06:45 AM', action: 'Pattern Detection scan completed', type: 'scan', status: 'completed' }
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-accent/30 rounded">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'completed' ? 'bg-green-400' : 
                    activity.status === 'in_progress' ? 'bg-yellow-400' : 'bg-red-400'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <Badge variant={activity.status === 'completed' ? 'default' : 'secondary'}>
                  {activity.status.replace('_', ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AutomationEngine;