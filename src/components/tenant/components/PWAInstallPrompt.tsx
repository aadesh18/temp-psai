import React, { useEffect, useState } from 'react';
import { Download, X, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePWA } from '@/hooks/usePWA';

const PWAInstallPrompt: React.FC = () => {
  const { isInstallable, isInstalled, installApp, dismissInstallPrompt, isUpdateAvailable, updateApp } = usePWA();
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Show prompt if installable and not dismissed recently
    const lastDismissed = localStorage.getItem('pwa-install-dismissed');
    const dismissedRecently = lastDismissed && (Date.now() - parseInt(lastDismissed)) < 7 * 24 * 60 * 60 * 1000; // 7 days
    
    if (isInstallable && !dismissedRecently && !isInstalled) {
      // Delay showing the prompt for better UX
      const timer = setTimeout(() => setShow(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isInstallable, isInstalled]);

  const handleInstall = async () => {
    try {
      await installApp();
      setShow(false);
    } catch (error) {
      console.error('Installation failed:', error);
    }
  };

  const handleDismiss = () => {
    dismissInstallPrompt();
    setShow(false);
  };

  const handleUpdate = () => {
    updateApp();
  };

  // Show update prompt
  if (isUpdateAvailable) {
    return (
      <div className="fixed bottom-20 left-4 right-4 z-50 animate-in slide-in-from-bottom duration-300">
        <div className="backdrop-blur-lg bg-primary/95 border border-white/20 rounded-2xl p-4 shadow-2xl">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <RefreshCw className="h-5 w-5 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-sm mb-1">
                Update Available
              </h3>
              <p className="text-white/80 text-xs mb-3">
                A new version is ready. Update now for the latest features.
              </p>
              
              <div className="flex gap-2">
                <Button
                  onClick={handleUpdate}
                  size="sm"
                  className="bg-white text-primary hover:bg-white/90 font-medium"
                >
                  Update Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show install prompt
  if (!show || isInstalled) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 animate-in slide-in-from-bottom duration-300">
      <div className="backdrop-blur-lg bg-primary/95 border border-white/20 rounded-2xl p-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <Download className="h-5 w-5 text-white" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-sm mb-1">
              Install Resident Portal
            </h3>
            <p className="text-white/80 text-xs mb-3">
              Get quick access from your home screen with offline support
            </p>
            
            <div className="flex gap-2">
              <Button
                onClick={handleInstall}
                size="sm"
                className="bg-white text-indigo-600 hover:bg-white/90 font-medium"
              >
                Install App
              </Button>
              <Button
                onClick={handleDismiss}
                size="sm"
                variant="ghost"
                className="text-white/80 hover:bg-white/10"
              >
                Not Now
              </Button>
            </div>
          </div>
          
          <button
            onClick={handleDismiss}
            className="text-white/60 hover:text-white transition-colors flex-shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;
