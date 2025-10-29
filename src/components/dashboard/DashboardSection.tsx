import React, { Suspense } from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DashboardSectionProps {
  children: React.ReactNode;
  title?: string;
  fallbackMessage?: string;
  loading?: boolean;
  className?: string;
}

const LoadingSkeleton = ({ title }: { title?: string }) => (
  <Card className="animate-pulse">
    {title && (
      <CardHeader>
        <Skeleton className="h-6 w-48" />
      </CardHeader>
    )}
    <CardContent className="space-y-3">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </CardContent>
  </Card>
);

const DashboardSection: React.FC<DashboardSectionProps> = ({
  children,
  title,
  fallbackMessage,
  loading = false,
  className = ""
}) => {
  if (loading) {
    return <LoadingSkeleton title={title} />;
  }

  return (
    <div className={className}>
      <ErrorBoundary 
        fallbackMessage={fallbackMessage || `Failed to load ${title || 'dashboard section'}`}
        showDetails={false}
      >
        <Suspense fallback={<LoadingSkeleton title={title} />}>
          {children}
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default DashboardSection;