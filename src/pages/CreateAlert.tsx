import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, AlertTriangle, Send, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { properties } from '@/data/mock-data';

const CreateAlert = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [alertForm, setAlertForm] = useState({
    type: '',
    severity: 'medium',
    propertyId: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!alertForm.type || !alertForm.propertyId || !alertForm.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // In a real app, this would make an API call to create the alert
    console.log('Creating alert:', alertForm);
    
    toast({
      title: "Alert Created",
      description: `${alertForm.type} alert has been created successfully and notifications sent to all stakeholders.`,
    });

    // Navigate back to alerts page
    navigate('/alerts');
  };

  const alertTypes = [
    { value: 'fire', label: 'Fire Emergency' },
    { value: 'flood', label: 'Flood/Water' },
    { value: 'power', label: 'Power Outage' },
    { value: 'weather', label: 'Weather Alert' },
    { value: 'security', label: 'Security Alert' },
    { value: 'maintenance', label: 'Maintenance Emergency' },
    { value: 'drill', label: 'Emergency Drill' },
    { value: 'other', label: 'Other' }
  ];

  const severityLevels = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/alerts')}
          className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Alerts
        </Button>
        <div>
          <h1 className="text-4xl font-bold text-white mb-3">Create Emergency Alert</h1>
          <p className="text-gray-300 text-lg">Send instant notifications to residents, staff, and emergency contacts</p>
        </div>
      </div>

      {/* Create Alert Form */}
      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            Alert Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="alert-type" className="text-white">Alert Type *</Label>
                <Select value={alertForm.type} onValueChange={(value) => setAlertForm(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                    <SelectValue placeholder="Select alert type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    {alertTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="alert-severity" className="text-white">Severity Level *</Label>
                <Select value={alertForm.severity} onValueChange={(value) => setAlertForm(prev => ({ ...prev, severity: value }))}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    {severityLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="property" className="text-white">Property *</Label>
              <Select value={alertForm.propertyId} onValueChange={(value) => setAlertForm(prev => ({ ...prev, propertyId: value }))}>
                <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                  <SelectValue placeholder="Select property" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  {properties.map((property) => (
                    <SelectItem key={property.id} value={property.id}>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        {property.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="alert-message" className="text-white">Alert Message *</Label>
              <Textarea
                id="alert-message"
                placeholder="Enter detailed alert message..."
                value={alertForm.message}
                onChange={(e) => setAlertForm(prev => ({ ...prev, message: e.target.value }))}
                className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 min-h-32"
                rows={4}
              />
            </div>

            <div className="bg-gray-800/50 border border-gray-600 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-yellow-400" />
                <span className="text-sm font-medium text-white">Alert Recipients</span>
              </div>
              <p className="text-sm text-gray-300">
                This alert will be sent to: All residents (156), Staff (12), Emergency contacts (8), Property managers (3)
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Notifications will be sent via SMS, email, push notifications, and emergency communication channels
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/alerts')}
                className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-red-600 hover:bg-red-700 shadow-3d-red hover:shadow-3d-red-hover"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Alert
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateAlert;