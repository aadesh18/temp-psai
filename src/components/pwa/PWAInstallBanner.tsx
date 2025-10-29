import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, X, Smartphone } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';

interface PWAInstallBannerProps {
  className?: string;
}

const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({ className }) => {
  const { isInstallable, installApp, dismissInstallPrompt } = usePWA();

  if (!isInstallable) return null;

  // Detect current app context
  const currentPath = window.location.pathname;
  const isMaintenanceApp = currentPath.includes('maintenance-team');
  const isVendorApp = currentPath.includes('vendor-tech');
  
  // App-specific branding
  const appConfig = isMaintenanceApp 
    ? {
        name: 'MaintShield Pro',
        description: 'Get the full maintenance team experience with offline access',
        gradientFrom: 'from-blue-600',
        gradientTo: 'to-blue-700',
        textColor: 'text-blue-600'
      }
    : isVendorApp
    ? {
        name: 'VendorShield Pro', 
        description: 'Get the full field tech experience with offline access',
        gradientFrom: 'from-red-600',
        gradientTo: 'to-red-700',
        textColor: 'text-red-600'
      }
    : {
        name: 'PropertyShield AI',
        description: 'Get the full platform experience with offline access',
        gradientFrom: 'from-red-600',
        gradientTo: 'to-red-700',
        textColor: 'text-red-600'
      };

  const handleInstall = async () => {
    try {
      await installApp();
    } catch (error) {
      console.error('Failed to install PWA:', error);
    }
  };

  return (
    <Card className={`fixed bottom-4 left-4 right-4 z-50 bg-gradient-to-r ${appConfig.gradientFrom} ${appConfig.gradientTo} text-white border-none shadow-lg ${className}`}>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Install {appConfig.name}</h3>
            <p className="text-xs text-white/90">{appConfig.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={handleInstall}
            className={`bg-white ${appConfig.textColor} hover:bg-white/90 font-semibold`}
          >
            <Download className="h-4 w-4 mr-1" />
            Install
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={dismissInstallPrompt}
            className="text-white hover:bg-white/20 p-2"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PWAInstallBanner;