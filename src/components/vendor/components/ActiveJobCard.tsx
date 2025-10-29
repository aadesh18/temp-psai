import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Navigation, 
  MapPin, 
  CheckCircle,
  QrCode
} from 'lucide-react';
import { handleNavigate } from '@/components/field-tech/utils/navigation';

interface ActiveJobCardProps {
  activeJob: any;
  onShowNameTag: () => void;
  onCompleteJob: (jobId: string) => void;
}

const ActiveJobCard: React.FC<ActiveJobCardProps> = ({
  activeJob,
  onShowNameTag,
  onCompleteJob
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (!activeJob) return null;

  return (
    <Card className="border-l-4 border-l-red-500 shadow-3d bg-black/95 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg text-white">Current Job</CardTitle>
          <Badge className={getPriorityColor(activeJob.priority)}>
            {activeJob.priority}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-white">
        <div>
          <h4 className="font-semibold text-white">{activeJob.title}</h4>
          <p className="text-sm text-gray-300">#{activeJob.workOrderNumber}</p>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-white">
          <MapPin className="h-4 w-4 text-gray-300" />
          <span>{activeJob.propertyAddress}</span>
          {activeJob.unitNumber && <span>Unit {activeJob.unitNumber}</span>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button 
            onClick={() => handleNavigate(activeJob.propertyAddress, activeJob.coordinates)}
            className="h-12 bg-red-600 hover:bg-red-700 text-white"
          >
            <Navigation className="h-5 w-5 mr-2" />
            Navigate
          </Button>
          <Button 
            onClick={onShowNameTag}
            className="h-12 bg-transparent border-2 border-white text-white hover:bg-white/10 hover:text-white"
          >
            <QrCode className="h-5 w-5 mr-2" />
            Show ID
          </Button>
        </div>
        
        <Button 
          onClick={() => onCompleteJob(activeJob.id)}
          className="w-full h-12 bg-green-600 hover:bg-green-700"
        >
          <CheckCircle className="h-5 w-5 mr-2" />
          Mark Complete
        </Button>
      </CardContent>
    </Card>
  );
};

export default ActiveJobCard;