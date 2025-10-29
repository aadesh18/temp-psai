import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Phone,
  Navigation,
  Clock,
  MapPin,
  X
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { handleNavigate, handleCall } from '@/components/field-tech/utils/navigation';

interface EmergencyAlert {
  id: string;
  maintenance_request_id: string;
  alert_type: 'urgent' | 'emergency';
  created_at: string;
  acknowledged_at: string | null;
  metadata: any;
  maintenance_request: {
    title: string;
    description: string;
    propertyAddress?: string;
    tenantPhone?: string;
    coordinates?: { lat: number; lng: number };
  };
}

interface EmergencyAlertBannerProps {
  onJobAccepted: (job: any) => void;
  onJobDetailRequested?: (job: any) => void;
  onStopAllSounds?: () => void;
}

const EmergencyAlertBanner = React.forwardRef<{ stopAllSounds: () => void; acknowledgeAlert: (alertId: string) => void }, EmergencyAlertBannerProps>(({ onJobAccepted, onJobDetailRequested }, ref) => {
  const [alerts, setAlerts] = useState<EmergencyAlert[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const [soundInterval, setSoundInterval] = useState<NodeJS.Timeout | null>(null);

  // Stop repeating sound alert
  const stopRepeatingSoundAlert = () => {
    if (soundInterval) {
      clearInterval(soundInterval);
      setSoundInterval(null);
    }
  };

  // Expose stopAllSounds and acknowledgeAlert functions to parent component
  React.useImperativeHandle(ref, () => ({
    stopAllSounds: () => {
      console.log('EMERGENCY STOP: Stopping all alert sounds immediately');
      
      // Stop repeating sound alert
      stopRepeatingSoundAlert();
      
      // Clear all global sound intervals
      const intervals = (window as any).__soundIntervals || [];
      intervals.forEach((interval: NodeJS.Timeout) => {
        clearInterval(interval);
        console.log('Cleared sound interval');
      });
      (window as any).__soundIntervals = [];
      
      // Clear all alerts to prevent re-triggering
      setAlerts([]);
      
      // Stop any running audio contexts
      try {
        if ((window as any).audioContext) {
          (window as any).audioContext.close();
          (window as any).audioContext = null;
        }
      } catch (error) {
        console.log('Error stopping audio context:', error);
      }
      
      console.log('All emergency alert sounds forcefully stopped');
    },
    acknowledgeAlert: (alertId: string) => {
      console.log('Acknowledging alert from parent:', alertId);
      acknowledgeAlert(alertId);
    }
  }));

  // Start repeating sound alert every 5 seconds
  const startRepeatingSoundAlert = () => {
    if (soundInterval) {
      clearInterval(soundInterval);
    }
    
    const interval = setInterval(() => {
      playAlertSound();
      if ('navigator' in window && 'vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
    }, 5000);
    
    setSoundInterval(interval);
    
    // Track intervals globally for emergency stopping
    (window as any).__soundIntervals = (window as any).__soundIntervals || [];
    (window as any).__soundIntervals.push(interval);
  };

  const playAlertSound = () => {
    // Create audio context for alert sound
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.3);
      
      // Repeat the sound
      setTimeout(() => {
        const oscillator2 = audioContext.createOscillator();
        const gainNode2 = audioContext.createGain();
        
        oscillator2.connect(gainNode2);
        gainNode2.connect(audioContext.destination);
        
        oscillator2.frequency.setValueAtTime(600, audioContext.currentTime);
        gainNode2.gain.setValueAtTime(0.3, audioContext.currentTime);
        
        oscillator2.start();
        oscillator2.stop(audioContext.currentTime + 0.3);
      }, 500);
    } catch (error) {
      console.error('Error playing alert sound:', error);
    }
  };

  useEffect(() => {
    // Check if alerts have been acknowledged to prevent re-creation
    const acknowledgedAlerts = JSON.parse(localStorage.getItem('acknowledgedAlerts') || '[]');
    const mockAlertId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
    
    if (acknowledgedAlerts.includes(mockAlertId)) {
      console.log('Mock alert already acknowledged, skipping creation');
      return;
    }

    // Inject mock pipe leak urgent job alert for testing with proper UUIDs
    const mockPipeLeakAlert: EmergencyAlert = {
      id: mockAlertId,
      maintenance_request_id: '550e8400-e29b-41d4-a716-446655440001',
      alert_type: 'urgent',
      created_at: new Date().toISOString(),
      acknowledged_at: null,
      metadata: {
        title: 'URGENT: Pipe Leak - Water Damage',
        property_id: '550e8400-e29b-41d4-a716-446655440011',
        priority: 'urgent',
        category: 'plumbing'
      },
      maintenance_request: {
        title: 'URGENT: Pipe Leak - Water Damage',
        description: 'Major pipe leak in Unit 4B causing significant water damage to flooring and walls. Water is actively flowing and spreading to adjacent units. Immediate repair required to prevent extensive property damage and potential mold issues.',
        propertyAddress: '1247 Sunset Boulevard, Unit 4B, Los Angeles, CA 90026',
        tenantPhone: '+1-555-0187',
        coordinates: { lat: 34.0522, lng: -118.2437 }
      }
    };

    // Add mock alert to state and trigger notifications
    setAlerts([mockPipeLeakAlert]);
    
    // Show browser notification for mock alert
    if ('Notification' in window && Notification.permission === 'granted') {
      showNotification(mockPipeLeakAlert);
    } else if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          showNotification(mockPipeLeakAlert);
        }
      });
    }
    
    // Play alert sound and vibrate for mock alert
    playAlertSound();
    if ('navigator' in window && 'vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 200]);
    }

    // Start repeating sound alerts
    startRepeatingSoundAlert();

    // Also fetch real alerts
    fetchEmergencyAlerts();
    
    // Subscribe to new emergency alerts
    const channel = supabase
      .channel('emergency-alerts')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'emergency_job_alerts'
      }, (payload) => {
        handleNewAlert(payload.new);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
      if (soundInterval) {
        clearInterval(soundInterval);
      }
    };
  }, []);

  // Monitor alerts to start/stop sound alerts
  useEffect(() => {
    if (alerts.length > 0 && !soundInterval) {
      startRepeatingSoundAlert();
    } else if (alerts.length === 0 && soundInterval) {
      stopRepeatingSoundAlert();
    }
  }, [alerts.length]);

  const fetchEmergencyAlerts = async () => {
    try {
      const { data, error } = await supabase
        .from('emergency_job_alerts')
        .select(`
          *,
          maintenance_requests!inner (
            title,
            description,
            property_id
          )
        `)
        .is('acknowledged_at', null)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching emergency alerts:', error);
        return;
      }

      // Transform the data to match our interface
      const transformedAlerts = (data || []).map((alert: any) => ({
        ...alert,
        alert_type: alert.alert_type as 'urgent' | 'emergency',
        metadata: alert.metadata || {},
        maintenance_request: {
          title: alert.maintenance_requests?.title || '',
          description: alert.maintenance_requests?.description || '',
          propertyAddress: 'Property Address',
          tenantPhone: '+1-555-0000',
          coordinates: { lat: 34.0522, lng: -118.2437 }
        }
      }));
      
      // Merge with existing alerts instead of replacing them
      setAlerts(prevAlerts => {
        // Combine real alerts with existing alerts (like mock alerts)
        const existingIds = prevAlerts.map(alert => alert.id);
        const newAlerts = transformedAlerts.filter(alert => !existingIds.includes(alert.id));
        return [...prevAlerts, ...newAlerts];
      });
      
      // Show browser notification for unacknowledged alerts
      if (transformedAlerts.length > 0 && 'Notification' in window) {
        if (Notification.permission === 'granted') {
          transformedAlerts.forEach(alert => showNotification(alert));
        } else if (Notification.permission !== 'denied') {
          Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
              transformedAlerts.forEach(alert => showNotification(alert));
            }
          });
        }
      }
    } catch (error) {
      console.error('Error in fetchEmergencyAlerts:', error);
    }
  };

  const handleNewAlert = async (alertData: any) => {
    try {
      // Fetch full alert with maintenance request data
      const { data, error } = await supabase
        .from('emergency_job_alerts')
        .select(`
          *,
          maintenance_requests!inner (
            title,
            description,
            property_id
          )
        `)
        .eq('id', alertData.id)
        .single();

      if (error) {
        console.error('Error fetching new alert:', error);
        return;
      }

      const transformedAlert = {
        ...data,
        alert_type: data.alert_type as 'urgent' | 'emergency',
        metadata: data.metadata || {},
        maintenance_request: {
          title: data.maintenance_requests?.title || '',
          description: data.maintenance_requests?.description || '',
          propertyAddress: 'Property Address',
          tenantPhone: '+1-555-0000',
          coordinates: { lat: 34.0522, lng: -118.2437 }
        }
      };

      setAlerts(prev => [transformedAlert, ...prev]);
      
      // Show notifications
      if ('Notification' in window && Notification.permission === 'granted') {
        showNotification(transformedAlert);
      }
      
      // Play alert sound and vibrate
      playAlertSound();
      if ('navigator' in window && 'vibrate' in navigator) {
        navigator.vibrate([200, 100, 200, 100, 200]);
      }
      
      // Send SMS notification
      await sendSMSNotification(transformedAlert);
      
    } catch (error) {
      console.error('Error handling new alert:', error);
    }
  };

  const showNotification = (alert: EmergencyAlert) => {
    const notification = new Notification(
      `${alert.alert_type.toUpperCase()} JOB ALERT`,
      {
        body: `${alert.metadata.title} - Immediate attention required`,
        icon: '/favicon.ico',
        tag: alert.id,
        requireInteraction: true
      }
    );

    notification.onclick = () => {
      window.focus();
      acknowledgeAlert(alert.id);
      notification.close();
    };
  };

  const sendSMSNotification = async (alert: EmergencyAlert) => {
    try {
      await supabase.functions.invoke('send-emergency-sms', {
        body: {
          alertId: alert.id,
          title: alert.metadata.title,
          alertType: alert.alert_type
        }
      });
    } catch (error) {
      console.error('Error sending SMS notification:', error);
    }
  };

  const acknowledgeAlert = async (alertId: string) => {
    try {
      console.log('Acknowledging alert:', alertId);
      
      // Store acknowledged alert ID to prevent re-creation
      const acknowledgedAlerts = JSON.parse(localStorage.getItem('acknowledgedAlerts') || '[]');
      if (!acknowledgedAlerts.includes(alertId)) {
        acknowledgedAlerts.push(alertId);
        localStorage.setItem('acknowledgedAlerts', JSON.stringify(acknowledgedAlerts));
      }
      
      // Immediately remove from UI for better UX
      setAlerts(prev => {
        const newAlerts = prev.filter(alert => alert.id !== alertId);
        console.log('Alerts after removal:', newAlerts.length);
        // Stop sound alerts when no alerts remain
        if (newAlerts.length === 0) {
          console.log('Stopping sound alerts - no alerts left');
          stopRepeatingSoundAlert();
        }
        return newAlerts;
      });

      // Try to update database (non-blocking) - only for real alerts, not mock ones
      if (!alertId.includes('a1b2c3d4-e5f6-7890-abcd-ef1234567890')) {
        const { error } = await supabase
          .from('emergency_job_alerts')
          .update({
            acknowledged_at: new Date().toISOString(),
            acknowledged_by: (await supabase.auth.getUser()).data.user?.id
          })
          .eq('id', alertId);

        if (error) {
          console.error('Error acknowledging alert in database:', error);
          // Don't re-add the alert - user experience is more important
        } else {
          console.log('Alert acknowledged in database successfully');
        }
      }
    } catch (error) {
      console.error('Error in acknowledgeAlert:', error);
      // Still keep the alert removed from UI
    }
  };

  const handleAcceptJob = (alert: EmergencyAlert) => {
    const job = {
      id: alert.maintenance_request_id,
      title: alert.metadata.title,
      description: alert.maintenance_request.description,
      priority: alert.alert_type,
      status: 'pending',
      propertyAddress: alert.maintenance_request.propertyAddress || 'Address not available',
      tenantPhone: alert.maintenance_request.tenantPhone || '+1-555-0000',
      coordinates: alert.maintenance_request.coordinates,
      workOrderNumber: `WO-${Date.now()}`,
      scheduledDate: new Date().toISOString(),
      estimatedHours: alert.alert_type === 'emergency' ? 1 : 2
    };

    acknowledgeAlert(alert.id);
    onJobAccepted(job);
  };

  const getAlertColor = (alertType: string) => {
    return alertType === 'emergency' ? 'bg-red-600' : 'bg-orange-500';
  };

  if (!isVisible || alerts.length === 0) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 p-2">
      {alerts.map((alert) => (
        <Card key={alert.id} className="mb-2 border-l-4 border-l-red-500 bg-red-50 shadow-lg">
          <CardContent className="p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2 flex-1 min-w-0">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className={`${getAlertColor(alert.alert_type)} text-white font-bold text-xs px-2 py-0.5`}>
                      {alert.alert_type.toUpperCase()}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(alert.created_at).toLocaleTimeString()}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 text-sm mb-1 line-clamp-1">{alert.metadata.title}</h3>
                  <p className="text-xs text-gray-700 mb-2 line-clamp-2">{alert.maintenance_request.description}</p>
                  
                  <div className="flex items-center gap-1 text-xs text-gray-600 mb-2">
                    <MapPin className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{alert.maintenance_request.propertyAddress || 'Location not specified'}</span>
                  </div>
                  
                  <div className="flex gap-1 flex-wrap">
                    <Button 
                      size="sm"
                      onClick={() => {
                        // Always acknowledge the alert to stop sounds immediately
                        acknowledgeAlert(alert.id);
                        
                        // Then handle the job action
                        if (onJobDetailRequested) {
                          onJobDetailRequested(alert);
                        } else {
                          handleAcceptJob(alert);
                        }
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-3 py-1 h-auto"
                    >
                      {onJobDetailRequested ? 'View Details' : 'Accept'}
                    </Button>
                  </div>
                </div>
              </div>
              
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => acknowledgeAlert(alert.id)}
                className="text-gray-500 hover:text-gray-700 p-1 h-auto flex-shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
});

export default EmergencyAlertBanner;