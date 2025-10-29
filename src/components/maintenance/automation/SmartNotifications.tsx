
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Bell, 
  Smartphone, 
  Mail, 
  MessageSquare, 
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Settings,
  Filter,
  Volume2,
  VolumeX
} from 'lucide-react';

interface NotificationRule {
  id: string;
  name: string;
  description: string;
  trigger: {
    event: string;
    conditions: string[];
  };
  channels: ('email' | 'sms' | 'push' | 'slack')[];
  recipients: {
    roles: string[];
    individuals: string[];
  };
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isActive: boolean;
  lastSent?: string;
  totalSent: number;
  deliveryRate: number;
}

interface NotificationStats {
  totalSent: number;
  deliveryRate: number;
  responseTime: string;
  activeRules: number;
}

const SmartNotifications: React.FC = () => {
  const [notificationRules, setNotificationRules] = useState<NotificationRule[]>([]);
  const [stats, setStats] = useState<NotificationStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNotificationData();
  }, []);

  const fetchNotificationData = async () => {
    // Simulate API call
    const mockRules: NotificationRule[] = [
      {
        id: '1',
        name: 'Emergency Work Orders',
        description: 'Immediate notifications for urgent maintenance issues',
        trigger: {
          event: 'work_order_created',
          conditions: ['priority = urgent', 'category = emergency']
        },
        channels: ['sms', 'push', 'slack'],
        recipients: {
          roles: ['manager', 'supervisor', 'on_call_technician'],
          individuals: []
        },
        priority: 'urgent',
        isActive: true,
        lastSent: '2024-03-20T14:30:00Z',
        totalSent: 23,
        deliveryRate: 98.5
      },
      {
        id: '2',
        name: 'Daily Maintenance Summary',
        description: 'End-of-day summary of completed and pending maintenance tasks',
        trigger: {
          event: 'schedule',
          conditions: ['time = 18:00', 'weekdays_only = true']
        },
        channels: ['email'],
        recipients: {
          roles: ['manager', 'supervisor'],
          individuals: ['john.doe@company.com']
        },
        priority: 'low',
        isActive: true,
        lastSent: '2024-03-19T18:00:00Z',
        totalSent: 45,
        deliveryRate: 100
      },
      {
        id: '3',
        name: 'Overdue Task Alerts',
        description: 'Notifications when tasks exceed their due date',
        trigger: {
          event: 'task_overdue',
          conditions: ['overdue_hours > 24']
        },
        channels: ['email', 'push'],
        recipients: {
          roles: ['assigned_technician', 'supervisor'],
          individuals: []
        },
        priority: 'high',
        isActive: true,
        lastSent: '2024-03-20T09:15:00Z',
        totalSent: 12,
        deliveryRate: 91.7
      },
      {
        id: '4',
        name: 'Equipment Failure Predictions',
        description: 'AI-powered predictions of potential equipment failures',
        trigger: {
          event: 'prediction_alert',
          conditions: ['confidence > 85%', 'time_to_failure < 7_days']
        },
        channels: ['email', 'slack'],
        recipients: {
          roles: ['maintenance_team', 'manager'],
          individuals: []
        },
        priority: 'medium',
        isActive: true,
        lastSent: '2024-03-18T11:45:00Z',
        totalSent: 8,
        deliveryRate: 95.0
      },
      {
        id: '5',
        name: 'Tenant Request Updates',
        description: 'Keep tenants informed about their maintenance requests',
        trigger: {
          event: 'request_status_change',
          conditions: ['status_changed = true', 'notify_tenant = true']
        },
        channels: ['email', 'sms'],
        recipients: {
          roles: ['tenant'],
          individuals: []
        },
        priority: 'medium',
        isActive: true,
        lastSent: '2024-03-20T16:20:00Z',
        totalSent: 67,
        deliveryRate: 87.2
      }
    ];

    const mockStats: NotificationStats = {
      totalSent: mockRules.reduce((acc, rule) => acc + rule.totalSent, 0),
      deliveryRate: mockRules.reduce((acc, rule) => acc + rule.deliveryRate, 0) / mockRules.length,
      responseTime: '2.3 seconds',
      activeRules: mockRules.filter(rule => rule.isActive).length
    };

    setNotificationRules(mockRules);
    setStats(mockStats);
    setIsLoading(false);
  };

  const toggleRule = (ruleId: string) => {
    setNotificationRules(prev => 
      prev.map(rule => 
        rule.id === ruleId 
          ? { ...rule, isActive: !rule.isActive }
          : rule
      )
    );
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-green-500/20 text-green-300 border-green-500/50',
      medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
      high: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
      urgent: 'bg-red-500/20 text-red-300 border-red-500/50'
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'email': return <Mail className="h-4 w-4" />;
      case 'sms': return <Smartphone className="h-4 w-4" />;
      case 'push': return <Bell className="h-4 w-4" />;
      case 'slack': return <MessageSquare className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const getDeliveryRateColor = (rate: number) => {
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
      {/* Notifications Overview */}
      <Card className="bg-gradient-to-r from-blue-900/20 to-green-900/20 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Bell className="h-6 w-6 text-blue-400" />
            Smart Notifications
          </CardTitle>
          <p className="text-blue-200">Intelligent notification system for maintenance operations</p>
        </CardHeader>
        <CardContent>
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <Mail className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-400">{stats.totalSent}</div>
                <div className="text-sm text-gray-300">Total Sent</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-400">{stats.deliveryRate.toFixed(1)}%</div>
                <div className="text-sm text-gray-300">Delivery Rate</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <Clock className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-400">{stats.responseTime}</div>
                <div className="text-sm text-gray-300">Avg Response</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <Volume2 className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-yellow-400">{stats.activeRules}</div>
                <div className="text-sm text-gray-300">Active Rules</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notification Rules */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="h-5 w-5 text-blue-500" />
            Notification Rules
          </h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Bell className="h-4 w-4 mr-2" />
              New Rule
            </Button>
          </div>
        </div>

        {notificationRules.map((rule) => (
          <Card key={rule.id} className="bg-gray-900/95 border-gray-700/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{rule.name}</h3>
                    <Badge className={`border ${getPriorityColor(rule.priority)}`}>
                      {rule.priority.toUpperCase()}
                    </Badge>
                    <Switch
                      checked={rule.isActive}
                      onCheckedChange={() => toggleRule(rule.id)}
                    />
                    {rule.isActive ? (
                      <Volume2 className="h-4 w-4 text-green-400" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-gray-400" />
                    )}
                  </div>
                  <p className="text-gray-300 text-sm mb-3">{rule.description}</p>
                  
                  <div className="flex items-center gap-6 text-sm text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      Sent: {rule.totalSent}
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4" />
                      Delivery: <span className={getDeliveryRateColor(rule.deliveryRate)}>{rule.deliveryRate}%</span>
                    </div>
                    {rule.lastSent && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Last: {new Date(rule.lastSent).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Trigger Configuration */}
              <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                <h4 className="text-white font-medium mb-2">Trigger Event:</h4>
                <div className="text-sm text-gray-300 mb-2">
                  <strong>Event:</strong> {rule.trigger.event}
                </div>
                <div className="text-sm text-gray-300">
                  <strong>Conditions:</strong> {rule.trigger.conditions.join(', ')}
                </div>
              </div>

              {/* Channels and Recipients */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                  <h4 className="text-blue-300 font-medium mb-2 flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    Channels:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {rule.channels.map((channel, idx) => (
                      <Badge key={idx} variant="outline" className="flex items-center gap-1">
                        {getChannelIcon(channel)}
                        {channel.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                  <h4 className="text-green-300 font-medium mb-2 flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Recipients:
                  </h4>
                  <div className="text-sm text-gray-300">
                    <div><strong>Roles:</strong> {rule.recipients.roles.join(', ')}</div>
                    {rule.recipients.individuals.length > 0 && (
                      <div><strong>Individuals:</strong> {rule.recipients.individuals.length} people</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Edit Rule
                  </Button>
                  <Button size="sm" variant="outline">
                    Test Send
                  </Button>
                  <Button size="sm" variant="outline">
                    View Logs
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
    </div>
  );
};

export default SmartNotifications;
