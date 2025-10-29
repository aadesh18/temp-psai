
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const TechnicalSpecifications = () => {
  return (
    <Card className="bg-gray-800 text-white border-gray-700">
      <CardHeader>
        <CardTitle>Technical Implementation</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="security" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="geofencing">Geofencing</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
          </TabsList>
          
          <TabsContent value="security" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
                <h4 className="font-semibold mb-2">Encryption</h4>
                <ul className="text-sm space-y-1">
                  <li>• End-to-end encrypted communication</li>
                  <li>• AES-256 verification codes</li>
                  <li>• TLS 1.3 for all data transmission</li>
                  <li>• Zero-knowledge architecture</li>
                </ul>
              </div>
              <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
                <h4 className="font-semibold mb-2">Authentication</h4>
                <ul className="text-sm space-y-1">
                  <li>• Multi-factor verification required</li>
                  <li>• Biometric photo comparison</li>
                  <li>• Time-limited access tokens</li>
                  <li>• Audit trail for all interactions</li>
                </ul>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="geofencing" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
                <h4 className="font-semibold mb-2">Proximity Detection</h4>
                <ul className="text-sm space-y-1">
                  <li>• GPS accuracy within 3-5 meters</li>
                  <li>• Automatic boundary adjustment</li>
                  <li>• Battery-optimized location tracking</li>
                  <li>• Fallback to network-based location</li>
                </ul>
              </div>
              <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
                <h4 className="font-semibold mb-2">Smart Notifications</h4>
                <ul className="text-sm space-y-1">
                  <li>• Progressive proximity alerts</li>
                  <li>• Customizable notification radius</li>
                  <li>• Silent mode for sensitive locations</li>
                  <li>• Emergency override capabilities</li>
                </ul>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="verification" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
                <h4 className="font-semibold mb-2">QR Codes</h4>
                <ul className="text-sm space-y-1">
                  <li>• Dynamic, time-sensitive codes</li>
                  <li>• Encrypted work order data</li>
                  <li>• One-time use verification</li>
                </ul>
              </div>
              <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
                <h4 className="font-semibold mb-2">Photo ID</h4>
                <ul className="text-sm space-y-1">
                  <li>• Real-time facial recognition</li>
                  <li>• Photo verification matching</li>
                  <li>• Liveness detection</li>
                </ul>
              </div>
              <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
                <h4 className="font-semibold mb-2">Backup Methods</h4>
                <ul className="text-sm space-y-1">
                  <li>• SMS verification codes</li>
                  <li>• Phone call confirmation</li>
                  <li>• Manager override options</li>
                </ul>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="integration" className="space-y-4">
            <div className="p-4 border border-gray-600 bg-gray-700 rounded-lg">
              <h4 className="font-semibold mb-2">System Integration Points</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                <div>
                  <h5 className="font-medium">Work Order System</h5>
                  <ul className="text-sm space-y-1 mt-1">
                    <li>• Automatic technician assignment</li>
                    <li>• Real-time status updates</li>
                    <li>• Completion verification</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium">Vendor Management</h5>
                  <ul className="text-sm space-y-1 mt-1">
                    <li>• Credential verification</li>
                    <li>• Performance tracking</li>
                    <li>• Emergency vendor dispatch</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default TechnicalSpecifications;
