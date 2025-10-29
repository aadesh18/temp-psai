
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Smartphone, Shield } from 'lucide-react';

interface DemoControlsProps {
  selectedView: string;
  onViewChange: (view: string) => void;
}

const DemoControls = ({ selectedView, onViewChange }: DemoControlsProps) => {
  return (
    <Card className="bg-gray-800 text-white border-gray-700">
      <CardHeader>
        <CardTitle>Interactive Demo</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Select Device View:</label>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={selectedView === 'technician' ? 'default' : 'outline'}
              onClick={() => onViewChange('technician')}
              className="flex items-center gap-2"
            >
              <Users className="h-4 w-4" />
              Technician
            </Button>
            <Button
              variant={selectedView === 'tenant' ? 'default' : 'outline'}
              onClick={() => onViewChange('tenant')}
              className="flex items-center gap-2"
            >
              <Smartphone className="h-4 w-4" />
              Tenant
            </Button>
          </div>
        </div>

        <div className="p-4 bg-gray-700 text-white rounded-lg">
          <h4 className="font-medium mb-2">Current Scenario:</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Work Order:</span>
              <Badge variant="outline">#1523</Badge>
            </div>
            <div className="flex justify-between">
              <span>Technician:</span>
              <span>Sarah Wilson</span>
            </div>
            <div className="flex justify-between">
              <span>Service:</span>
              <span>HVAC Repair</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <Badge className="bg-yellow-100 text-yellow-800">En Route</Badge>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gray-700 text-white rounded-lg">
          <h4 className="font-medium mb-2 flex items-center gap-2">
            <Shield className="h-4 w-4 text-blue-400" />
            Security Process:
          </h4>
          <ol className="text-sm space-y-1 list-decimal list-inside">
            <li>Technician approaches property (geofencing activated)</li>
            <li>Tenant receives proximity notification</li>
            <li>Both devices detect nearby presence</li>
            <li>Verification code exchange</li>
            <li>Digital handshake completed</li>
            <li>Secure access granted</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
};

export default DemoControls;
