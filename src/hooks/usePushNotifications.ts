import { useState, useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { PushNotifications, Token, PushNotificationSchema, ActionPerformed } from '@capacitor/push-notifications';

interface PushNotificationHook {
  isSupported: boolean;
  isRegistered: boolean;
  pushToken: string | null;
  permission: NotificationPermission;
  requestPermission: () => Promise<boolean>;
  registerForPushNotifications: () => Promise<void>;
  unregisterFromPushNotifications: () => Promise<void>;
  lastNotification: PushNotificationSchema | null;
}

export const usePushNotifications = (): PushNotificationHook => {
  const [isSupported] = useState(() => {
    return Capacitor.isNativePlatform() || 'PushManager' in window;
  });
  
  const [isRegistered, setIsRegistered] = useState(false);
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [lastNotification, setLastNotification] = useState<PushNotificationSchema | null>(null);

  useEffect(() => {
    if (!isSupported) return;

    // Initialize push notifications for native platforms
    if (Capacitor.isNativePlatform()) {
      initializeNativePushNotifications();
    } else {
      // Web push notifications
      initializeWebPushNotifications();
    }

    return () => {
      if (Capacitor.isNativePlatform()) {
        PushNotifications.removeAllListeners();
      }
    };
  }, [isSupported]);

  const initializeNativePushNotifications = async () => {
    try {
      // Request permission
      const result = await PushNotifications.requestPermissions();
      
      if (result.receive === 'granted') {
        await PushNotifications.register();
        setPermission('granted');
      } else {
        setPermission('denied');
      }

      // Listen for registration success
      PushNotifications.addListener('registration', (token: Token) => {
        console.log('Push registration success, token: ' + token.value);
        setPushToken(token.value);
        setIsRegistered(true);
        
        // Send token to backend for storage
        sendTokenToBackend(token.value);
      });

      // Listen for registration error
      PushNotifications.addListener('registrationError', (error: any) => {
        console.error('Error on registration: ' + JSON.stringify(error));
        setIsRegistered(false);
      });

      // Listen for push notifications
      PushNotifications.addListener('pushNotificationReceived', (notification: PushNotificationSchema) => {
        console.log('Push notification received: ', notification);
        setLastNotification(notification);
        
        // Handle emergency job notifications (VendorShield)
        if (notification.data?.type === 'emergency_job') {
          handleEmergencyNotification(notification);
        }
        
        // Handle tenant-specific notifications
        if (notification.data?.type === 'maintenance_update') {
          handleTenantMaintenanceUpdate(notification);
        }
        
        if (notification.data?.type === 'property_message') {
          handleTenantMessage(notification);
        }
      });

      // Listen for notification actions
      PushNotifications.addListener('pushNotificationActionPerformed', (notification: ActionPerformed) => {
        console.log('Push notification action performed: ', notification);
        
        // VendorShield actions
        if (notification.actionId === 'accept_job') {
          window.location.href = `/vendor-tech?job=${notification.notification.data?.jobId}`;
        }
        
        // Tenant actions
        if (notification.actionId === 'view_request') {
          window.location.href = `/tenant?tab=tracking&request=${notification.notification.data?.requestId}`;
        }
        
        if (notification.actionId === 'view_message') {
          window.location.href = `/tenant?tab=communication`;
        }
      });

    } catch (error) {
      console.error('Error initializing native push notifications:', error);
    }
  };

  const initializeWebPushNotifications = async () => {
    try {
      // Check current permission
      if ('Notification' in window) {
        setPermission(Notification.permission);
      }

      // Register service worker for push notifications
      if ('serviceWorker' in navigator && 'PushManager' in window) {
        const registration = await navigator.serviceWorker.ready;
        
        // Check if already subscribed
        const existingSubscription = await registration.pushManager.getSubscription();
        if (existingSubscription) {
          setIsRegistered(true);
          setPushToken(JSON.stringify(existingSubscription));
        }
      }
    } catch (error) {
      console.error('Error initializing web push notifications:', error);
    }
  };

  const requestPermission = async (): Promise<boolean> => {
    try {
      if (Capacitor.isNativePlatform()) {
        const result = await PushNotifications.requestPermissions();
        const granted = result.receive === 'granted';
        setPermission(granted ? 'granted' : 'denied');
        return granted;
      } else {
        // Web notifications
        if ('Notification' in window) {
          const result = await Notification.requestPermission();
          setPermission(result);
          return result === 'granted';
        }
      }
      return false;
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  };

  const registerForPushNotifications = async (): Promise<void> => {
    try {
      if (permission !== 'granted') {
        const granted = await requestPermission();
        if (!granted) {
          throw new Error('Push notification permission denied');
        }
      }

      if (Capacitor.isNativePlatform()) {
        await PushNotifications.register();
      } else {
        // Web push registration
        if ('serviceWorker' in navigator && 'PushManager' in window) {
          const registration = await navigator.serviceWorker.ready;
          
          const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: 'YOUR_VAPID_PUBLIC_KEY_HERE' // Replace with generated public key
          });
          
          setPushToken(JSON.stringify(subscription));
          setIsRegistered(true);
          
          // Send subscription to backend
          await sendTokenToBackend(JSON.stringify(subscription));
        }
      }
    } catch (error) {
      console.error('Error registering for push notifications:', error);
      throw error;
    }
  };

  const unregisterFromPushNotifications = async (): Promise<void> => {
    try {
      if (Capacitor.isNativePlatform()) {
        // Native platforms don't have direct unregister, but we can remove from backend
        if (pushToken) {
          await removeTokenFromBackend(pushToken);
        }
      } else {
        // Web push unregister
        if ('serviceWorker' in navigator && 'PushManager' in window) {
          const registration = await navigator.serviceWorker.ready;
          const subscription = await registration.pushManager.getSubscription();
          
          if (subscription) {
            await subscription.unsubscribe();
            await removeTokenFromBackend(JSON.stringify(subscription));
          }
        }
      }
      
      setIsRegistered(false);
      setPushToken(null);
    } catch (error) {
      console.error('Error unregistering from push notifications:', error);
      throw error;
    }
  };

  const sendTokenToBackend = async (token: string) => {
    try {
      // Send to your backend API to store the push token
      const response = await fetch('/api/push-tokens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token,
          platform: Capacitor.getPlatform(),
          userId: 'current-user-id' // Get from auth context
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save push token');
      }
    } catch (error) {
      console.error('Error sending token to backend:', error);
    }
  };

  const removeTokenFromBackend = async (token: string) => {
    try {
      await fetch('/api/push-tokens', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token })
      });
    } catch (error) {
      console.error('Error removing token from backend:', error);
    }
  };

  const handleEmergencyNotification = (notification: PushNotificationSchema) => {
    // Show urgent visual/audio alerts for emergency jobs
    if (notification.data?.priority === 'urgent' || notification.data?.type === 'emergency') {
      // Trigger app-specific emergency handling
      const event = new CustomEvent('emergency-job', { detail: notification.data });
      window.dispatchEvent(event);
    }
  };

  const handleTenantMaintenanceUpdate = (notification: PushNotificationSchema) => {
    // Handle tenant-specific maintenance updates
    const event = new CustomEvent('tenant-maintenance-update', { detail: notification.data });
    window.dispatchEvent(event);
  };

  const handleTenantMessage = (notification: PushNotificationSchema) => {
    // Handle tenant-specific property messages
    const event = new CustomEvent('tenant-message', { detail: notification.data });
    window.dispatchEvent(event);
  };

  return {
    isSupported,
    isRegistered,
    pushToken,
    permission,
    requestPermission,
    registerForPushNotifications,
    unregisterFromPushNotifications,
    lastNotification
  };
};