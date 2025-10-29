
import { toast } from 'sonner';

export const handleNavigate = (address: string, coordinates?: { lat: number; lng: number }) => {
  try {
    if (coordinates) {
      const { lat, lng } = coordinates;
      
      if (/Android/i.test(navigator.userAgent)) {
        window.open(`https://maps.google.com/maps?daddr=${lat},${lng}`, '_blank');
      } else if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        window.open(`maps://maps.google.com/maps?daddr=${lat},${lng}`, '_blank');
      } else {
        window.open(`https://maps.google.com/maps?daddr=${lat},${lng}`, '_blank');
      }
    } else {
      const encodedAddress = encodeURIComponent(address);
      window.open(`https://maps.google.com/maps?daddr=${encodedAddress}`, '_blank');
    }
    
    toast.success('Opening navigation to job location');
  } catch (error) {
    console.error('Navigation error:', error);
    toast.error('Unable to open navigation. Please check your device settings.');
  }
};

export const handleCall = (number: string = '+1-555-TENANT') => {
  try {
    window.open(`tel:${number}`, '_self');
    toast.success('Initiating call...');
  } catch (error) {
    toast.error('Unable to make call');
  }
};

export const handleMessage = () => {
  toast.success('Opening message interface...');
};
