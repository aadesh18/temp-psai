import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Globe, Zap, Settings } from 'lucide-react';
import { APIEndpoint } from '@/types/api-integration';
import { 
  getStatusColor, 
  getStatusIcon, 
  getTypeIcon, 
  calculateRateLimitUsage,
  formatNumber 
} from '@/utils/api-integration-utils';

interface APIEndpointCardProps {
  endpoint: APIEndpoint;
  onTest: (endpointId: string) => void;
}

const APIEndpointCard: React.FC<APIEndpointCardProps> = ({ endpoint, onTest }) => {
  const StatusIcon = getStatusIcon(endpoint.status);
  const TypeIcon = getTypeIcon(endpoint.type);
  const rateLimitUsage = calculateRateLimitUsage(endpoint.rateLimit, endpoint.rateLimitRemaining);

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div className={`p-2 rounded-full ${getStatusColor(endpoint.status)}`}>
            <TypeIcon className="h-4 w-4" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h4 className="font-semibold text-foreground">{endpoint.name}</h4>
              <Badge className={getStatusColor(endpoint.status)}>
                <StatusIcon className="h-4 w-4 mr-1" />
                {endpoint.status}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {endpoint.type.toUpperCase()}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {endpoint.method}
              </Badge>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">{endpoint.description}</p>
            
            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
              <Globe className="h-3 w-3" />
              <span className="font-mono">{endpoint.url}</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="font-medium">Requests Today:</span>
                <p className="text-foreground">{formatNumber(endpoint.requestsToday)}</p>
              </div>
              <div>
                <span className="font-medium">Success Rate:</span>
                <p className="text-foreground">{endpoint.successRate}%</p>
              </div>
              <div>
                <span className="font-medium">Avg Response:</span>
                <p className="text-foreground">{endpoint.avgResponseTime}ms</p>
              </div>
              <div>
                <span className="font-medium">Rate Limit:</span>
                <p className="text-foreground">{endpoint.rateLimitRemaining}/{endpoint.rateLimit}</p>
              </div>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Rate Limit Usage</span>
                <span className="text-xs text-muted-foreground">{rateLimitUsage}%</span>
              </div>
              <Progress value={rateLimitUsage} className="h-2" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onTest(endpoint.id)}
          >
            <Zap className="h-4 w-4 mr-1" />
            Test
          </Button>
          <Button size="sm" variant="outline">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default APIEndpointCard;