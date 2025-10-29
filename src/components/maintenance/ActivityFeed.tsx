
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap } from 'lucide-react';

interface ActivityItem {
  time: string;
  event: string;
  type: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  const getActivityColor = (type: string) => {
    switch (type) {
      case 'navigation': return 'text-indigo-400';
      case 'prediction': return 'text-purple-400';
      case 'vendor': return 'text-blue-400';
      case 'completion': return 'text-green-400';
      default: return 'text-orange-400';
    }
  };

  return (
    <Card className="bg-gray-900/95 border-red-500/20 backdrop-blur-sm shadow-3d hover:shadow-3d-hover transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Zap className="h-5 w-5 text-yellow-400" />
          Real-time Activity Feed
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors">
              <activity.icon className={`h-4 w-4 ${getActivityColor(activity.type)}`} />
              <div className="flex-1">
                <p className="text-sm text-white">{activity.event}</p>
                <p className="text-xs text-gray-400">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ActivityFeed;
