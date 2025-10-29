import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Clock, 
  Coffee, 
  UtensilsCrossed,
  X,
  CheckCircle
} from 'lucide-react';

interface AIAlert {
  id: string;
  alert_type: string;
  alert_message: string;
  severity: string;
  is_acknowledged: boolean;
  created_at: string;
  metadata: any;
}

interface AIAlertBannerProps {
  alerts: AIAlert[];
  onAcknowledge: (alertId: string) => void;
}

const AIAlertBanner: React.FC<AIAlertBannerProps> = ({ alerts, onAcknowledge }) => {
  if (!alerts || alerts.length === 0) return null;

  const getAlertIcon = (alertType: string) => {
    switch (alertType) {
      case 'break_reminder':
        return <Coffee className="h-5 w-5" />;
      case 'lunch_reminder':
        return <UtensilsCrossed className="h-5 w-5" />;
      case 'overtime_warning':
      case 'clock_out_reminder':
        return <Clock className="h-5 w-5" />;
      case 'compliance_violation':
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <AlertTriangle className="h-5 w-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-600';
      case 'high':
        return 'bg-orange-600';
      case 'medium':
        return 'bg-yellow-600';
      case 'low':
        return 'bg-blue-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getSeverityBorderColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'border-l-red-500';
      case 'high':
        return 'border-l-orange-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-blue-500';
      default:
        return 'border-l-gray-500';
    }
  };

  return (
    <div className="space-y-2 mb-4">
      {alerts.map((alert) => (
        <Card 
          key={alert.id} 
          className={`bg-black/90 backdrop-blur-sm border-white/20 text-white border-l-4 ${getSeverityBorderColor(alert.severity)}`}
        >
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)}`}>
                {getAlertIcon(alert.alert_type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-white">AI Assistant</h4>
                  <Badge className={`${getSeverityColor(alert.severity)} text-white`}>
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-sm text-white/90 mb-2">{alert.alert_message}</p>
                <p className="text-xs text-white/60">
                  {new Date(alert.created_at).toLocaleTimeString()}
                </p>
              </div>
              
              <Button
                size="sm"
                onClick={() => onAcknowledge(alert.id)}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Got it
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default AIAlertBanner;