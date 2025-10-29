
import React, { useState, useEffect } from 'react';
import { TabComponentProps } from './types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAlertsByPropertyId } from '@/data/mock-data';
import { useToast } from '@/hooks/use-toast';
import { Alert } from '@/types';

const AlertsTab: React.FC<TabComponentProps> = ({ property }) => {
  const initialAlerts = getAlertsByPropertyId(property.id);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const { toast } = useToast();
  const [isCreateAlertOpen, setIsCreateAlertOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [isViewDetailsOpen, setIsViewDetailsOpen] = useState(false);
  const [resolvingAlerts, setResolvingAlerts] = useState<Set<string>>(new Set());
  const [alertForm, setAlertForm] = useState({
    type: '',
    message: '',
    severity: 'medium'
  });

  // Update alerts when property changes
  useEffect(() => {
    setAlerts(getAlertsByPropertyId(property.id));
  }, [property.id]);

  const handleCreateAlert = () => {
    if (!alertForm.type || !alertForm.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newAlert: Alert = {
      id: `alert-${Date.now()}`,
      type: alertForm.type as Alert['type'],
      propertyId: property.id,
      message: alertForm.message,
      severity: alertForm.severity as Alert['severity'],
      isActive: true,
      createdBy: 'user-1', // In a real app, this would be the current user ID
      createdAt: new Date().toISOString(),
      recipients: ['user-1', 'user-2'] // In a real app, this would be determined by business logic
    };

    // Update local state
    setAlerts(prev => [newAlert, ...prev]);

    // In a real app, this would make an API call to create the alert
    console.log('Creating alert:', newAlert);

    toast({
      title: "Alert Created",
      description: `${alertForm.type} alert has been created successfully`,
    });

    // Reset form and close modal
    setAlertForm({ type: '', message: '', severity: 'medium' });
    setIsCreateAlertOpen(false);
  };

  const handleResolveAlert = async (alertId: string) => {
    // Add to resolving set for loading state
    setResolvingAlerts(prev => new Set([...prev, alertId]));

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Update local state to mark alert as resolved
      setAlerts(prev => prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, isActive: false, resolvedAt: new Date().toISOString() }
          : alert
      ));

      // Update selected alert if it's the one being resolved
      setSelectedAlert(prev => 
        prev && prev.id === alertId 
          ? { ...prev, isActive: false, resolvedAt: new Date().toISOString() }
          : prev
      );

      // In a real app, this would make an API call to resolve the alert
      console.log('Resolving alert:', alertId);
      
      toast({
        title: "Alert Resolved",
        description: "Alert has been marked as resolved",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to resolve alert. Please try again.",
        variant: "destructive"
      });
    } finally {
      // Remove from resolving set
      setResolvingAlerts(prev => {
        const newSet = new Set(prev);
        newSet.delete(alertId);
        return newSet;
      });
    }
  };

  const handleViewDetails = (alert: Alert) => {
    setSelectedAlert(alert);
    setIsViewDetailsOpen(true);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400';
      case 'high': return 'text-orange-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-black border border-gray-700 rounded-lg">
      <div className="p-4 flex justify-between items-center border-b border-gray-700">
        <h3 className="font-medium text-white">Property Alerts</h3>
        <Dialog open={isCreateAlertOpen} onOpenChange={setIsCreateAlertOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-red-600 hover:bg-red-700">
              Create Alert
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-700 text-white">
            <DialogHeader>
              <DialogTitle>Create New Alert</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="alert-type">Alert Type *</Label>
                <Select value={alertForm.type} onValueChange={(value) => setAlertForm(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                    <SelectValue placeholder="Select alert type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="fire">Fire</SelectItem>
                    <SelectItem value="flood">Flood</SelectItem>
                    <SelectItem value="power">Power Outage</SelectItem>
                    <SelectItem value="weather">Weather</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="alert-severity">Severity</Label>
                <Select value={alertForm.severity} onValueChange={(value) => setAlertForm(prev => ({ ...prev, severity: value }))}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="alert-message">Message *</Label>
                <Textarea
                  id="alert-message"
                  placeholder="Describe the alert details..."
                  value={alertForm.message}
                  onChange={(e) => setAlertForm(prev => ({ ...prev, message: e.target.value }))}
                  className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsCreateAlertOpen(false)}
                  className="border-gray-600 text-white hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateAlert}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Create Alert
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      {alerts.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-gray-300">No alerts for this property</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-700">
          {alerts.map(alert => (
            <div 
              key={alert.id} 
              className={`p-4 hover:bg-gray-800 cursor-pointer transition-all duration-200 ${
                !alert.isActive ? 'opacity-75 bg-gray-900/50' : ''
              }`}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-medium uppercase text-white">
                  {alert.type} ALERT
                  {alert.isActive ? (
                    <span className="ml-2 text-red-400">• Active</span>
                  ) : (
                    <span className="ml-2 text-green-400">• Resolved</span>
                  )}
                </h4>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">
                    {new Date(alert.createdAt).toLocaleString()}
                  </span>
                  {!alert.isActive && alert.resolvedAt && (
                    <span className="text-xs text-green-400">
                      Resolved {new Date(alert.resolvedAt).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm mt-1 text-gray-300">
                {alert.message}
              </p>
              <div className="flex space-x-2 mt-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-gray-600 text-white hover:bg-gray-800"
                  onClick={() => handleViewDetails(alert)}
                >
                  View Details
                </Button>
                {alert.isActive && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-red-600 text-red-400 hover:bg-red-900/20"
                    onClick={() => handleResolveAlert(alert.id)}
                    disabled={resolvingAlerts.has(alert.id)}
                  >
                    {resolvingAlerts.has(alert.id) ? (
                      <>
                        <div className="animate-spin h-3 w-3 border border-red-400 border-t-transparent rounded-full mr-1" />
                        Resolving...
                      </>
                    ) : (
                      'Resolve'
                    )}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Alert Details Modal */}
      <Dialog open={isViewDetailsOpen} onOpenChange={setIsViewDetailsOpen}>
        <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">Alert Details</DialogTitle>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-400">Alert Type</Label>
                  <p className="text-white font-medium uppercase">{selectedAlert.type}</p>
                </div>
                <div>
                  <Label className="text-gray-400">Severity</Label>
                  <p className={`font-medium capitalize ${getSeverityColor(selectedAlert.severity)}`}>
                    {selectedAlert.severity}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-400">Status</Label>
                  <p className={`font-medium ${selectedAlert.isActive ? 'text-red-400' : 'text-green-400'}`}>
                    {selectedAlert.isActive ? 'Active' : 'Resolved'}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-400">Created</Label>
                  <p className="text-white">{new Date(selectedAlert.createdAt).toLocaleString()}</p>
                </div>
              </div>

              {!selectedAlert.isActive && selectedAlert.resolvedAt && (
                <div>
                  <Label className="text-gray-400">Resolved</Label>
                  <p className="text-green-400">{new Date(selectedAlert.resolvedAt).toLocaleString()}</p>
                </div>
              )}

              <div>
                <Label className="text-gray-400">Message</Label>
                <p className="text-white mt-1 p-3 bg-gray-800 rounded border">{selectedAlert.message}</p>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsViewDetailsOpen(false)}
                  className="border-gray-600 text-white hover:bg-gray-800"
                >
                  Close
                </Button>
                {selectedAlert.isActive && (
                  <Button 
                    className="bg-red-600 hover:bg-red-700"
                    onClick={() => {
                      handleResolveAlert(selectedAlert.id);
                      setIsViewDetailsOpen(false);
                    }}
                    disabled={resolvingAlerts.has(selectedAlert.id)}
                  >
                    {resolvingAlerts.has(selectedAlert.id) ? (
                      <>
                        <div className="animate-spin h-3 w-3 border border-white border-t-transparent rounded-full mr-1" />
                        Resolving...
                      </>
                    ) : (
                      'Resolve Alert'
                    )}
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AlertsTab;
