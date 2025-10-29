import { useMemo, useCallback } from 'react';

/**
 * Performance optimization hook for dashboard components
 * Provides memoized values and callbacks to prevent unnecessary re-renders
 */

export const useDashboardPerformance = () => {
  // Memoized navigation handlers to prevent re-creation on every render
  const navigationHandlers = useMemo(() => ({
    goToWorkOrders: (navigate: (path: string) => void) => () => navigate('/work-orders'),
    goToMaintenance: (navigate: (path: string) => void) => () => navigate('/maintenance'),
    goToAlerts: (navigate: (path: string) => void) => () => navigate('/alerts'),
    goToVendors: (navigate: (path: string) => void) => () => navigate('/vendors'),
    goToCommunications: (navigate: (path: string) => void) => () => navigate('/communications'),
    goToWorkOrder: (navigate: (path: string) => void) => (id: string) => navigate(`/work-orders/${id}`),
    goToAlert: (navigate: (path: string) => void) => (id: string) => navigate(`/alerts/${id}`)
  }), []);

  // Memoized scroll handler
  const createScrollHandler = useCallback((elementId: string) => {
    return () => {
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    };
  }, []);

  // Performance monitoring utilities
  const performanceMonitor = useMemo(() => ({
    markStart: (label: string) => {
      if (typeof performance !== 'undefined' && performance.mark) {
        performance.mark(`${label}-start`);
      }
    },
    markEnd: (label: string) => {
      if (typeof performance !== 'undefined' && performance.mark && performance.measure) {
        performance.mark(`${label}-end`);
        performance.measure(label, `${label}-start`, `${label}-end`);
      }
    },
    getMetrics: () => {
      if (typeof performance !== 'undefined' && performance.getEntriesByType) {
        return performance.getEntriesByType('measure');
      }
      return [];
    }
  }), []);

  return {
    navigationHandlers,
    createScrollHandler,
    performanceMonitor
  };
};