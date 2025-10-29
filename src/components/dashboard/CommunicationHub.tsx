
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { MessageSquare, Bell, Clock, Loader2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCommunications } from '@/hooks/useCommunications';

interface CommunicationHubProps {
  onViewAll: () => void;
}

const CommunicationHub: React.FC<CommunicationHubProps> = ({ onViewAll }) => {
  const [isOpen, setIsOpen] = useState(true);
  const { communications, unreadCount, loading, error } = useCommunications(5);

  console.log('CommunicationHub render:', { communications, unreadCount, loading, error });

  const priorityColors = {
    low: 'text-green-400',
    medium: 'text-yellow-400',
    high: 'text-orange-400',
    urgent: 'text-red-400',
  };

  const typeIcons = {
    announcement: <Bell className="h-4 w-4" />,
    maintenance_notice: <Bell className="h-4 w-4" />,
    emergency_alert: <Bell className="h-4 w-4 text-red-400" />,
    vendor_update: <MessageSquare className="h-4 w-4" />,
    insurance_update: <MessageSquare className="h-4 w-4" />,
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className="overflow-hidden">
        <CollapsibleTrigger asChild>
          <CardHeader className="flex flex-row items-center justify-between pb-4 cursor-pointer hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent transition-all duration-300">
            <div className="flex-1 flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <CardTitle className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                    Communications
                  </CardTitle>
                  {unreadCount > 0 && (
                    <span className="bg-primary text-primary-foreground rounded-md px-2.5 py-1 text-xs font-semibold shadow-sm whitespace-nowrap">
                      {unreadCount} new {unreadCount === 1 ? 'message' : 'messages'}
                    </span>
                  )}
                  <span className="bg-orange-500 text-white rounded-md px-2.5 py-1 text-xs font-semibold shadow-sm whitespace-nowrap">
                    priority
                  </span>
                  <span className="bg-purple-600 text-white rounded-md px-2.5 py-1 text-xs font-semibold shadow-sm whitespace-nowrap">
                    response required
                  </span>
                </div>
                <CardDescription className="text-gray-600 dark:text-gray-400">Recent messages and announcements</CardDescription>
              </div>
            </div>
            <ChevronDown className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ml-2 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0">
        <div className="space-y-2">
          {loading ? (
            <div className="py-6 text-center text-gray-500 flex items-center justify-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading communications...
            </div>
          ) : error ? (
            <div className="py-6 text-center text-red-600">
              Error: {error}
            </div>
          ) : communications.length === 0 ? (
            <div className="py-6 text-center text-gray-500">
              No recent communications
            </div>
          ) : (
            communications.map((comm) => (
              <div 
                key={comm.id}
                className="flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-all border border-gray-200"
              >
                <div className="mt-1 p-2 bg-gray-100 rounded-lg">
                  {typeIcons[comm.type] || <MessageSquare className="h-4 w-4 text-gray-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-semibold text-sm text-gray-900">{comm.title}</p>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {new Date(comm.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                    {comm.content}
                  </p>
                  <div className="flex items-center mt-2 text-xs text-gray-500">
                    <Clock className="h-3 w-3 mr-1" />
                    {comm.scheduledFor ? `Scheduled for ${new Date(comm.scheduledFor).toLocaleString()}` : 
                     comm.sentAt ? `Sent ${new Date(comm.sentAt).toLocaleString()}` : 'Draft'}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        <div className="mt-4">
          <Button 
            variant="outline"
            className="w-full"
            size="sm" 
            onClick={onViewAll}
          >
            View All Communications
          </Button>
        </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};

export default CommunicationHub;
