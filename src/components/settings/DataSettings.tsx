
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Database } from 'lucide-react';

const DataSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Database className="h-5 w-5 text-cyan-400" />
            Data & Privacy Settings
          </CardTitle>
          <CardDescription>
            Manage your data, privacy controls, and export options
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">Data & privacy settings coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataSettings;
