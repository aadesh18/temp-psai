
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MobileTabContentProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  isLoading?: boolean;
  onRefresh?: () => void;
}

const MobileTabContent: React.FC<MobileTabContentProps> = ({
  children,
  title,
  subtitle,
  isLoading,
  onRefresh
}) => {
  return (
    <div className="space-y-4">
      {/* Tab Header */}
      {(title || subtitle || onRefresh) && (
        <Card className="bg-gray-900/95 border-gray-700/50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                {title && (
                  <CardTitle className="text-lg text-white truncate">
                    {title}
                  </CardTitle>
                )}
                {subtitle && (
                  <p className="text-sm text-gray-400 mt-1">
                    {subtitle}
                  </p>
                )}
              </div>
              {onRefresh && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={onRefresh}
                  disabled={isLoading}
                  className="flex-shrink-0 ml-2"
                >
                  <RefreshCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
                </Button>
              )}
            </div>
          </CardHeader>
        </Card>
      )}

      {/* Tab Content */}
      <ScrollArea className="h-[calc(100vh-280px)]">
        <div className="space-y-4 pb-6">
          {children}
        </div>
      </ScrollArea>
    </div>
  );
};

export default MobileTabContent;
