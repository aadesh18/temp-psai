
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const ComplianceWatchdog = () => {
  const activeAlerts = [
    {
      type: 'Filing Deadline',
      description: 'Water damage claim must be filed within 48 hours',
      timeRemaining: '18 hours',
      severity: 'high',
      state: 'Texas'
    },
    {
      type: 'Documentation Required',
      description: 'Submit repair estimates for approval',
      timeRemaining: '5 days',
      severity: 'medium',
      state: 'California'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-white">
            <Bell className="h-6 w-6 text-red-600" />
            Compliance Watchdog™
          </h1>
          <p className="text-gray-300">Never miss critical deadlines again</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-3d hover:shadow-3d-hover">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeAlerts.map((alert, index) => (
                <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={alert.severity === 'high' ? 'bg-red-600 text-white border-red-500' : 'bg-yellow-600 text-white border-yellow-500'}>
                      {alert.type}
                    </Badge>
                    <span className="text-sm text-gray-400">{alert.state}</span>
                  </div>
                  <p className="text-sm font-medium mb-2 text-white">{alert.description}</p>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-300">{alert.timeRemaining} remaining</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <CheckCircle className="h-5 w-5 text-green-600" />
              State-Specific Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-4">
              Built-in compliance tracking for all 50 states, including local building codes and insurance regulations.
            </p>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white shadow-3d-red hover:shadow-3d-red-hover">
              View State Requirements
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ComplianceWatchdog;
