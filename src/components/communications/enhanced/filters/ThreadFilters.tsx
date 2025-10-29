import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { EnhancedMessageThread } from '@/types/enhancedCommunication';

interface ThreadFiltersProps {
  threads: EnhancedMessageThread[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  children: React.ReactNode;
}

const ThreadFilters: React.FC<ThreadFiltersProps> = ({
  threads,
  activeFilter,
  onFilterChange,
  children
}) => {
  const unreadCount = threads.filter(t => (t.unread_count || 0) > 0).length;

  return (
    <Tabs value={activeFilter} onValueChange={onFilterChange}>
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-white/10 backdrop-blur-md border-white/20">
        <TabsTrigger value="all" className="data-[state=active]:bg-white/20">
          All Threads
        </TabsTrigger>
        <TabsTrigger value="unread" className="data-[state=active]:bg-white/20">
          Unread ({unreadCount})
        </TabsTrigger>
        <TabsTrigger value="work_orders" className="data-[state=active]:bg-white/20">
          Work Orders
        </TabsTrigger>
        <TabsTrigger value="emergency" className="data-[state=active]:bg-white/20">
          Emergency
        </TabsTrigger>
        <TabsTrigger value="my_threads" className="data-[state=active]:bg-white/20">
          My Threads
        </TabsTrigger>
      </TabsList>

      <TabsContent value={activeFilter} className="mt-6">
        {children}
      </TabsContent>
    </Tabs>
  );
};

export default ThreadFilters;
