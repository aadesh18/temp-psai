import React from 'react';
import { AlertCircle, Flame, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const EmergencyServicesButton: React.FC = () => {
  const { toast } = useToast();
  
  const handleEmergencyClick = () => {
    toast({
      title: "Emergency Services",
      description: "Contacting emergency maintenance team...",
      variant: "destructive",
    });
  };
  
  return (
    <Button
      onClick={handleEmergencyClick}
      className="w-full h-16 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group"
    >
      {/* Animated shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
      
      <div className="flex items-center gap-3 relative z-10">
        <div className="flex gap-2">
          <Droplets className="h-6 w-6 animate-pulse" style={{ animationDelay: '0ms' }} />
          <Flame className="h-6 w-6 animate-pulse" style={{ animationDelay: '150ms' }} />
          <AlertCircle className="h-6 w-6 animate-pulse" style={{ animationDelay: '300ms' }} />
        </div>
        <span>Water / Fire / Smoke Services</span>
      </div>
    </Button>
  );
};

export default EmergencyServicesButton;
