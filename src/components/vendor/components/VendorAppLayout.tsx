import React from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

interface VendorAppLayoutProps {
  children: React.ReactNode;
}

const VendorAppLayout: React.FC<VendorAppLayoutProps> = ({ children }) => {
  const isMobile = useIsMobile();

  if (!isMobile) {
    return (
      <div className="max-w-md mx-auto">
        <Card>
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
            <h3 className="text-lg font-semibold mb-2">Mobile Device Required</h3>
            <p className="text-muted-foreground">
              The Vendor Technician app is designed for mobile devices. Please access this from your phone or tablet.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-gray-50">
      {/* Clean Notion-like mobile layout */}
      
      <div className="relative flex flex-col h-full">
        {children}
      </div>
    </div>
  );
};

export default VendorAppLayout;