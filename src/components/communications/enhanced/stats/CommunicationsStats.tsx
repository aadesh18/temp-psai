import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Clock, Wrench, AlertTriangle } from 'lucide-react';
import type { EnhancedMessageThread } from '@/types/enhancedCommunication';

interface CommunicationsStatsProps {
  threads: EnhancedMessageThread[];
}

const CommunicationsStats: React.FC<CommunicationsStatsProps> = ({ threads }) => {
  const totalUnread = threads.reduce((sum, thread) => sum + (thread.unread_count || 0), 0);
  const workOrderCount = threads.filter(t => t.thread_type === 'work_order').length;
  const emergencyCount = threads.filter(t => t.thread_type === 'emergency').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-blue-400" />
            <div>
              <p className="text-white/60 text-sm">Total Threads</p>
              <p className="text-2xl font-bold text-white">{threads.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Clock className="h-8 w-8 text-orange-400" />
            <div>
              <p className="text-white/60 text-sm">Unread Messages</p>
              <p className="text-2xl font-bold text-white">{totalUnread}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Wrench className="h-8 w-8 text-blue-400" />
            <div>
              <p className="text-white/60 text-sm">Work Orders</p>
              <p className="text-2xl font-bold text-white">{workOrderCount}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-red-400" />
            <div>
              <p className="text-white/60 text-sm">Emergency</p>
              <p className="text-2xl font-bold text-white">{emergencyCount}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunicationsStats;
