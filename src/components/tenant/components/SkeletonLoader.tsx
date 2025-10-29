import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface SkeletonLoaderProps {
  type?: 'request' | 'message' | 'tracking';
  count?: number;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ 
  type = 'request', 
  count = 3 
}) => {
  if (type === 'request') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-lg border border-white/20 animate-pulse">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-5 w-2/3 bg-white/20" />
                  <Skeleton className="h-4 w-1/3 bg-white/10" />
                </div>
                <Skeleton className="h-6 w-20 bg-white/20 rounded-full" />
              </div>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full bg-white/10" />
              <Skeleton className="h-4 w-4/5 bg-white/10 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (type === 'message') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={`flex ${i % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
            <Card className="bg-white/10 backdrop-blur-lg border border-white/20 max-w-[80%] animate-pulse">
              <CardContent className="p-3 space-y-2">
                <Skeleton className="h-4 w-32 bg-white/20" />
                <Skeleton className="h-3 w-48 bg-white/10" />
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'tracking') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="relative pl-8 pb-8 animate-pulse">
            <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-white/20" />
            {i < count - 1 && (
              <div className="absolute left-3 top-6 w-0.5 h-full bg-white/10" />
            )}
            <div className="ml-4">
              <Skeleton className="h-4 w-2/3 bg-white/20 mb-2" />
              <Skeleton className="h-3 w-1/3 bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
};
