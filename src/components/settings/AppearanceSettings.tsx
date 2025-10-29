
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette } from 'lucide-react';

const AppearanceSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Palette className="h-5 w-5 text-pink-400" />
            Appearance Settings
          </CardTitle>
          <CardDescription>
            Customize your theme, layout, and accessibility preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">Appearance settings coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AppearanceSettings;
