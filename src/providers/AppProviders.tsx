import React from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import ErrorBoundary from '@/components/ui/error-boundary';
import { ErrorFallback } from '@/components/common/ErrorFallback';
import { createQueryClient } from './QueryProvider';
// import { useGlobalErrorHandling } from '@/hooks/useGlobalErrorHandling';

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  const [queryClient] = React.useState(() => createQueryClient());

  try {
    return (
        <ErrorBoundary fallback={<ErrorFallback />}>
          <QueryClientProvider client={queryClient}>
            <ErrorBoundary fallback={<ErrorFallback />}>
              <AuthProvider>
                <ErrorBoundary fallback={<ErrorFallback />}>
                  <ThemeProvider>
                    <ErrorBoundary fallback={<ErrorFallback />}>
                      <BrowserRouter>
                        {children}
                      </BrowserRouter>
                    </ErrorBoundary>
                  </ThemeProvider>
                </ErrorBoundary>
              </AuthProvider>
            </ErrorBoundary>
          </QueryClientProvider>
        </ErrorBoundary>
    );
  } catch (error) {
    console.error('Provider setup error:', error);
    return <ErrorFallback error={error as Error} />;
  }
};