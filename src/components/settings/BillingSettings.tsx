
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';

const BillingSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <CreditCard className="h-5 w-5 text-green-400" />
            Billing & Usage Settings
          </CardTitle>
          <CardDescription>
            Manage your subscription, payment methods, and usage metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">Billing settings coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default BillingSettings;
