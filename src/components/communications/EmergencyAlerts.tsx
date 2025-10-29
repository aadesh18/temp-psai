
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Bell, AlertTriangle, Zap, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const EmergencyAlerts = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('general');

  const handleSendAlert = () => {
    if (alertMessage.trim()) {
      toast({
        title: "Emergency Alert Sent",
        description: "Alert has been sent to all residents and staff via SMS, email, and push notifications.",
      });
      setAlertMessage('');
    }
  };

  const alertTypes = [
    { id: 'fire', label: 'Fire Emergency', color: 'bg-red-600' },
    { id: 'flood', label: 'Flood/Water', color: 'bg-blue-600' },
    { id: 'power', label: 'Power Outage', color: 'bg-yellow-600' },
    { id: 'security', label: 'Security Alert', color: 'bg-purple-600' },
    { id: 'general', label: 'General Emergency', color: 'bg-gray-600' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/communications')}
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-white">Emergency Communications</h1>
            <p className="text-red-100">Instant mass notification system</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Send Alert */}
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-red-700">
              <Bell className="h-5 w-5" />
              <span>Send Emergency Alert</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Alert Type</label>
              <div className="flex flex-wrap gap-2">
                {alertTypes.map((type) => (
                  <Button
                    key={type.id}
                    variant={alertType === type.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAlertType(type.id)}
                    className={alertType === type.id ? type.color : ''}
                  >
                    {type.label}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Alert Message</label>
              <Textarea
                placeholder="Enter emergency alert message..."
                value={alertMessage}
                onChange={(e) => setAlertMessage(e.target.value)}
                className="min-h-32"
              />
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-800">Alert Recipients</span>
              </div>
              <p className="text-sm text-yellow-700 mt-1">
                This alert will be sent to: All residents (156), Staff (12), Emergency contacts (8)
              </p>
            </div>

            <Button 
              onClick={handleSendAlert}
              className="w-full bg-red-600 hover:bg-red-700 text-white"
              disabled={!alertMessage.trim()}
            >
              <Send className="h-4 w-4 mr-2" />
              Send Emergency Alert
            </Button>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-orange-600" />
              <span>Recent Emergency Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: '1',
                  type: 'power',
                  message: 'Planned power outage in Building A from 2-4 PM today',
                  timestamp: '2 hours ago',
                  status: 'sent'
                },
                {
                  id: '2',
                  type: 'fire',
                  message: 'Fire drill scheduled for tomorrow at 10 AM',
                  timestamp: '1 day ago',
                  status: 'sent'
                }
              ].map((alert) => (
                <div key={alert.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={
                          alertTypes.find(t => t.id === alert.type)?.color || 'bg-gray-600'
                        }>
                          {alertTypes.find(t => t.id === alert.type)?.label}
                        </Badge>
                        <span className="text-xs text-gray-500">{alert.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-700">{alert.message}</p>
                    </div>
                    <Badge variant="outline" className="text-green-700 bg-green-50">
                      {alert.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmergencyAlerts;
