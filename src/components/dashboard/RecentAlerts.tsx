import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { AlertCircle, AlertTriangle, ChevronDown } from 'lucide-react';
import { Alert as AlertType } from '@/types';
import { Button } from '@/components/ui/button';

interface RecentAlertsProps {
  alerts: AlertType[];
  onViewAlert: (alertId: string) => void;
  onViewAll: () => void;
}

const RecentAlerts: React.FC<RecentAlertsProps> = ({ alerts, onViewAlert, onViewAll }) => {
  const [isOpen, setIsOpen] = useState(false);

  const alertTypeIcons = {
    fire: <AlertTriangle className="h-4 w-4 text-red-400" />,
    flood: <AlertTriangle className="h-4 w-4 text-blue-400" />,
    power: <AlertTriangle className="h-4 w-4 text-yellow-400" />,
    weather: <AlertTriangle className="h-4 w-4 text-orange-400" />,
    security: <AlertTriangle className="h-4 w-4 text-red-400" />,
    drill: <AlertCircle className="h-4 w-4 text-green-400" />,
    other: <AlertTriangle className="h-4 w-4 text-gray-400" />,
  };

  const alertStatusColors = {
    active: 'text-red-400 bg-red-500/20 border-red-500/30',
    resolved: 'text-green-400 bg-green-500/20 border-green-500/30',
  };
  
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className="overflow-hidden">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                  Recent Alerts
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400 font-medium">Latest alerts across your properties</CardDescription>
              </div>
              <ChevronDown className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {alerts.length === 0 ? (
                <div className="py-6 text-center text-gray-500 dark:text-gray-400">
                  No recent alerts
                </div>
              ) : (
                alerts.map((alert, index) => (
                  <div 
                    key={alert.id}
                    className="flex items-start space-x-3 p-4 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent cursor-pointer transition-all duration-300 border border-gray-200/50 dark:border-slate-700/50 hover:shadow-md hover:-translate-y-0.5 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm animate-slide-up"
                    style={{ animationDelay: `${index * 75}ms` }}
                    onClick={() => onViewAlert(alert.id)}
                  >
                    <div className="mt-1 p-2.5 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-slate-700 dark:to-slate-600 rounded-xl shadow-sm">{alertTypeIcons[alert.type]}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">
                          {alert.type.toUpperCase()} ALERT
                        </p>
                        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded flex-shrink-0">
                          {new Date(alert.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mt-1">
                        {alert.message}
                      </p>
                      <p className="text-xs mt-2">
                        {alert.isActive ? (
                          <span className={`font-medium px-2 py-1 rounded-full border ${alertStatusColors.active}`}>Active</span>
                        ) : (
                          <span className={`px-2 py-1 rounded-full border ${alertStatusColors.resolved}`}>Resolved</span>
                        )}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="pt-4">
              <Button 
                variant="outline"
                className="w-full"
                size="sm" 
                onClick={onViewAll}
              >
                View All Alerts
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};

export default RecentAlerts;
