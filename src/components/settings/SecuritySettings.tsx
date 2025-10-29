
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

const SecuritySettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Shield className="h-5 w-5 text-green-400" />
            Security Settings
          </CardTitle>
          <CardDescription>
            Manage your security preferences and two-factor authentication
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">Security settings coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecuritySettings;
