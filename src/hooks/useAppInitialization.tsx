import React from 'react';

export const useAppInitialization = () => {
  const [isInitialized, setIsInitialized] = React.useState(false);
  const [initError, setInitError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    const initializeApp = async () => {
      try {
        // Check critical dependencies
        if (typeof window === 'undefined') {
          throw new Error('Window object not available');
        }

        // Verify localStorage is available
        try {
          localStorage.setItem('test', 'test');
          localStorage.removeItem('test');
        } catch (storageError) {
          console.warn('LocalStorage not available:', storageError);
        }

        // Check if required APIs are available
        if (!window.fetch) {
          throw new Error('Fetch API not available');
        }

        // Small delay to show loading state
        await new Promise(resolve => setTimeout(resolve, 100));

        setIsInitialized(true);
      } catch (error) {
        console.error('App initialization failed:', error);
        setInitError(error as Error);
      }
    };

    initializeApp();
  }, []);

  const retryInitialization = () => {
    setInitError(null);
    setIsInitialized(false);
    window.location.reload();
  };

  return {
    isInitialized,
    initError,
    retryInitialization
  };
};