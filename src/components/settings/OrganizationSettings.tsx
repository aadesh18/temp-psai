
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building } from 'lucide-react';

const OrganizationSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Building className="h-5 w-5 text-blue-400" />
            Organization Settings
          </CardTitle>
          <CardDescription>
            Manage your organization settings and team members
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">Organization settings coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrganizationSettings;
