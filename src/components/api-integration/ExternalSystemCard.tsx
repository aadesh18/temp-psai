import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Settings } from 'lucide-react';
import { ExternalSystem } from '@/types/api-integration';
import { getStatusColor, getStatusIcon, getSystemLogoColor } from '@/utils/api-integration-utils';

interface ExternalSystemCardProps {
  system: ExternalSystem;
}

const ExternalSystemCard: React.FC<ExternalSystemCardProps> = ({ system }) => {
  const StatusIcon = getStatusIcon(system.status);

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm font-bold text-white ${getSystemLogoColor(system.status)}`}>
            {system.logo}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h4 className="font-semibold text-foreground">{system.name}</h4>
              <Badge className={getStatusColor(system.status)}>
                <StatusIcon className="h-4 w-4 mr-1" />
                {system.status}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {system.type.replace('_', ' ')}
              </Badge>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">{system.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
              <div>
                <span className="font-medium">Data Flow:</span>
                <p className="text-foreground">{system.dataFlow}</p>
              </div>
              <div>
                <span className="font-medium">Last Sync:</span>
                <p className="text-foreground">{system.lastSync}</p>
              </div>
              <div>
                <span className="font-medium">Sync Status:</span>
                <Badge className={getStatusColor(system.syncStatus)}>
                  {system.syncStatus}
                </Badge>
              </div>
            </div>

            <div>
              <span className="text-sm font-medium">Endpoints:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {system.endpoints.map((endpoint, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {endpoint}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            <RefreshCw className="h-4 w-4 mr-1" />
            Sync
          </Button>
          <Button size="sm" variant="outline">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ExternalSystemCard;