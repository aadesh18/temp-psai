
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

interface Alert {
  type: 'success' | 'warning' | 'info';
  message: string;
  time: string;
}

const ComplianceAlerts = () => {
  const recentAlerts: Alert[] = [
    { type: 'success', message: 'FEMA Business Ready certification renewed successfully', time: '2 hours ago' },
    { type: 'warning', message: 'Fire suppression system inspection due in 30 days', time: '1 day ago' },
    { type: 'info', message: 'New NFPA 101 updates available for review', time: '3 days ago' }
  ];

  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <AlertTriangle className="h-6 w-6 text-red-400" />
          Compliance Alerts & Updates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentAlerts.map((alert, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800/70 transition-colors">
              <div className={`w-2 h-2 rounded-full ${
                alert.type === 'success' ? 'bg-green-400' :
                alert.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
              }`} />
              <div className="flex-1">
                <p className="text-white">{alert.message}</p>
                <p className="text-sm text-gray-400">{alert.time}</p>
              </div>
              <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white">
                View Details
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ComplianceAlerts;
