import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Smartphone, 
  QrCode, 
  Share, 
  Download,
  Users,
  MessageSquare,
  ExternalLink
} from 'lucide-react';

const TenantAppAccessCard: React.FC = () => {
  const handleGenerateQR = () => {
    // Generate QR code for tenant app access
    const tenantAppUrl = `${window.location.origin}/tenant-auth`;
    console.log('Generate QR for:', tenantAppUrl);
  };

  const handleShareLink = () => {
    const tenantAppUrl = `${window.location.origin}/tenant-auth`;
    navigator.clipboard.writeText(tenantAppUrl);
  };

  return (
    <Card className="border-dashed border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-primary" />
          Tenant Mobile App
          <Badge variant="outline" className="ml-auto">
            Phase 2 Active
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="space-y-1">
            <div className="text-2xl font-bold text-primary">156</div>
            <div className="text-xs text-muted-foreground">Tenants</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-green-600">142</div>
            <div className="text-xs text-muted-foreground">App Users</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-blue-600">23</div>
            <div className="text-xs text-muted-foreground">Active Requests</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">App Features:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            <Badge variant="secondary" className="text-xs">
              Maintenance Requests
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Real-time Chat
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Request Tracking
            </Badge>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <Button 
              variant="outline"
              className="flex-1 gap-2"
              size="sm" 
              onClick={handleGenerateQR}
            >
              <QrCode className="h-4 w-4" />
              QR Code
            </Button>
            <Button 
              variant="outline"
              className="flex-1 gap-2"
              size="sm" 
              onClick={handleShareLink}
            >
              <Share className="h-4 w-4" />
              Share Link
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Button 
              size="sm" 
              className="flex-1 gap-2"
              onClick={() => window.open('/tenant-engagement', '_blank')}
            >
              <Users className="h-4 w-4" />
              Manage Tenants
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              className="gap-2"
              onClick={() => window.open('/tenant-auth', '_blank')}
            >
              <ExternalLink className="h-4 w-4" />
              Preview App
            </Button>
          </div>
        </div>

        <div className="text-xs text-muted-foreground text-center pt-2 border-t">
          White-label mobile app for tenant engagement
        </div>
      </CardContent>
    </Card>
  );
};

export default TenantAppAccessCard;