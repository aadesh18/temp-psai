import { useState, useEffect } from 'react';

interface Location {
  lat: number;
  lng: number;
}

interface UseNameTagGeolocationProps {
  isMobile: boolean;
  targetLocation?: Location;
  onProximityChange?: (proximity: 'far' | 'near' | 'verified') => void;
  onNotify?: () => void;
}

export const useNameTagGeolocation = ({
  isMobile,
  targetLocation,
  onProximityChange,
  onNotify
}: UseNameTagGeolocationProps) => {
  const [location, setLocation] = useState<Location | null>(null);
  const [proximity, setProximity] = useState<'far' | 'near' | 'verified'>('far');

  const calculateDistance = (pos1: Location, pos2: Location): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (pos2.lat - pos1.lat) * Math.PI / 180;
    const dLng = (pos2.lng - pos1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(pos1.lat * Math.PI / 180) * Math.cos(pos2.lat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const showProximityNotification = (techName: string, company: string) => {
    if (Notification.permission === 'granted') {
      new Notification('Technician Nearby', {
        body: `${techName} from ${company} is approaching your location`,
        icon: '/placeholder.svg'
      });
      
      if (isMobile && 'vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
    }
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      await Notification.requestPermission();
    }
  };

  useEffect(() => {
    if (!navigator.geolocation || !targetLocation) return;

    const options = {
      enableHighAccuracy: true,
      maximumAge: isMobile ? 5000 : 10000,
      timeout: 5000
    };

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setLocation(userLocation);
        
        const distance = calculateDistance(userLocation, targetLocation);
        const newProximity = distance < 0.1 ? 'near' : 'far';
        
        if (newProximity !== proximity) {
          if (isMobile && 'vibrate' in navigator) {
            navigator.vibrate(200);
          }
          setProximity(newProximity);
          onProximityChange?.(newProximity);
          
          if (newProximity === 'near') {
            onNotify?.();
          }
        }
      },
      (error) => {
        console.error('Location error:', error);
        setProximity('near'); // Fallback to demo mode
      },
      options
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [targetLocation, proximity, isMobile, onProximityChange, onNotify]);

  return {
    location,
    proximity,
    setProximity,
    requestNotificationPermission,
    showProximityNotification
  };
};
