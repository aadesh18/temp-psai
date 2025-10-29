import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { LanguageSelector } from '@/components/ui/language-selector';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Bell, Mail, MessageSquare, Smartphone, AlertTriangle, Wrench, Users, Shield, Save, Globe } from 'lucide-react';
import { LanguageCode } from '@/types/user';

interface NotificationCategory {
  id: string;
  title: string;
  description: string;
  icon: any;
  channels: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

const NotificationSettings: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>(
    user?.preferredLanguage || 'en'
  );
  
  const [notifications, setNotifications] = useState<NotificationCategory[]>([
    {
      id: 'emergency',
      title: 'Emergency Alerts',
      description: 'Critical alerts about fires, floods, and other emergencies',
      icon: AlertTriangle,
      channels: { email: true, sms: true, push: true }
    },
    {
      id: 'maintenance',
      title: 'Maintenance Updates',
      description: 'Work order status updates and maintenance notifications',
      icon: Wrench,
      channels: { email: true, sms: false, push: true }
    },
    {
      id: 'security',
      title: 'Security Alerts',
      description: 'Login attempts, password changes, and security events',
      icon: Shield,
      channels: { email: true, sms: true, push: false }
    },
    {
      id: 'team',
      title: 'Team Updates',
      description: 'Team invitations, role changes, and collaboration updates',
      icon: Users,
      channels: { email: true, sms: false, push: false }
    },
    {
      id: 'system',
      title: 'System Notifications',
      description: 'System maintenance, updates, and platform announcements',
      icon: Bell,
      channels: { email: false, sms: false, push: true }
    }
  ]);

  const updateNotificationChannel = (categoryId: string, channel: 'email' | 'sms' | 'push', enabled: boolean) => {
    setNotifications(prev => 
      prev.map(cat => 
        cat.id === categoryId 
          ? { ...cat, channels: { ...cat.channels, [channel]: enabled } }
          : cat
      )
    );
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Simulate API call - would update both notification preferences and language
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Preferences Updated",
        description: "Your notification and language preferences have been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update preferences. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Language Preference */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Globe className="h-5 w-5 text-blue-400" />
            Language Preference
          </CardTitle>
          <CardDescription>
            Choose your preferred language for emergency alerts and notifications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-w-sm">
            <LanguageSelector
              value={preferredLanguage}
              onValueChange={setPreferredLanguage}
              label="Preferred Language for Emergency Alerts"
            />
            <p className="text-sm text-gray-400 mt-2">
              Emergency alerts will be sent in your preferred language when available. 
              English will be used as fallback if translation is not available.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Bell className="h-5 w-5 text-blue-400" />
            Notification Preferences
          </CardTitle>
          <CardDescription>
            Control how and when you receive notifications across different channels
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-lg bg-blue-900/20 border border-blue-700/30">
              <Mail className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <h3 className="font-medium text-white">Email</h3>
              <p className="text-sm text-gray-400">Delivered to {user?.email}</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-green-900/20 border border-green-700/30">
              <MessageSquare className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <h3 className="font-medium text-white">SMS</h3>
              <p className="text-sm text-gray-400">Sent to {user?.phone || 'No phone set'}</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-purple-900/20 border border-purple-700/30">
              <Smartphone className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <h3 className="font-medium text-white">Push</h3>
              <p className="text-sm text-gray-400">Browser notifications</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Categories */}
      <div className="space-y-4">
        {notifications.map((category) => {
          const Icon = category.icon;
          const activeChannels = Object.entries(category.channels).filter(([_, enabled]) => enabled).length;
          
          return (
            <Card key={category.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <Icon className="h-6 w-6 text-red-400 mt-1" />
                    <div>
                      <CardTitle className="text-lg text-white">{category.title}</CardTitle>
                      <CardDescription className="text-gray-400">
                        {category.description}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={`
                      ${activeChannels > 0 
                        ? 'bg-green-900/30 text-green-300 border-green-700' 
                        : 'bg-gray-900/30 text-gray-400 border-gray-700'
                      }
                    `}
                  >
                    {activeChannels} channel{activeChannels !== 1 ? 's' : ''} active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-3 rounded-lg border border-gray-700 bg-gray-800/30">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-blue-400" />
                      <Label htmlFor={`${category.id}-email`} className="text-white font-medium">Email</Label>
                    </div>
                    <Switch
                      id={`${category.id}-email`}
                      checked={category.channels.email}
                      onCheckedChange={(checked) => updateNotificationChannel(category.id, 'email', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg border border-gray-700 bg-gray-800/30">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-5 w-5 text-green-400" />
                      <Label htmlFor={`${category.id}-sms`} className="text-white font-medium">SMS</Label>
                    </div>
                    <Switch
                      id={`${category.id}-sms`}
                      checked={category.channels.sms}
                      onCheckedChange={(checked) => updateNotificationChannel(category.id, 'sms', checked)}
                      disabled={!user?.phone}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg border border-gray-700 bg-gray-800/30">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-5 w-5 text-purple-400" />
                      <Label htmlFor={`${category.id}-push`} className="text-white font-medium">Push</Label>
                    </div>
                    <Switch
                      id={`${category.id}-push`}
                      checked={category.channels.push}
                      onCheckedChange={(checked) => updateNotificationChannel(category.id, 'push', checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={isLoading}
          className="bg-red-600 hover:bg-red-700 text-white"
        >
          <Save className="h-4 w-4 mr-2" />
          {isLoading ? 'Saving...' : 'Save Preferences'}
        </Button>
      </div>

      {/* Quick Setup */}
      <Card className="border-yellow-500/20 bg-yellow-900/10">
        <CardHeader>
          <CardTitle className="text-yellow-300">Quick Setup</CardTitle>
          <CardDescription>
            Enable recommended notification settings for your role
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-yellow-600 text-yellow-300 hover:bg-yellow-600/20"
              onClick={() => {
                // Enable all emergency notifications
                setNotifications(prev => 
                  prev.map(cat => 
                    cat.id === 'emergency' 
                      ? { ...cat, channels: { email: true, sms: true, push: true } }
                      : cat
                  )
                );
              }}
            >
              Enable All Emergency Alerts
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-yellow-600 text-yellow-300 hover:bg-yellow-600/20"
              onClick={() => {
                // Disable all non-essential notifications
                setNotifications(prev => 
                  prev.map(cat => 
                    cat.id !== 'emergency' && cat.id !== 'security'
                      ? { ...cat, channels: { email: false, sms: false, push: false } }
                      : cat
                  )
                );
              }}
            >
              Quiet Mode (Essential Only)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationSettings;
