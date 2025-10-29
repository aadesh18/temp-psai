
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plug } from 'lucide-react';

const IntegrationSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Plug className="h-5 w-5 text-purple-400" />
            Integration Settings
          </CardTitle>
          <CardDescription>
            Manage API keys, webhooks, and third-party integrations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">Integration settings coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntegrationSettings;
