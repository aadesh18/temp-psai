import React from 'react';
import { 
  Briefcase,
  ClipboardCheck,
  MessageSquare,
  Calendar
} from 'lucide-react';
import VendorMetricCard from './VendorMetricCard';

interface MetricCardsGridProps {
  completedJobsCount?: number;
  activeJobsCount?: number;
  onNavigateToTab?: (tabName: string) => void;
}

const MetricCardsGrid: React.FC<MetricCardsGridProps> = ({
  completedJobsCount = 0,
  activeJobsCount = 0,
  onNavigateToTab
}) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <VendorMetricCard
        title="Jobs Today"
        value={activeJobsCount}
        icon={Briefcase}
        gradient="from-red-600 to-red-700"
        onClick={() => onNavigateToTab?.('jobs')}
        delay={0}
      />
      <VendorMetricCard
        title="Completed"
        value={completedJobsCount}
        icon={ClipboardCheck}
        gradient="from-green-600 to-green-700"
        onClick={() => onNavigateToTab?.('jobs')}
        delay={150}
      />
      <VendorMetricCard
        title="Messages"
        value={5}
        icon={MessageSquare}
        gradient="from-blue-600 to-blue-700"
        onClick={() => onNavigateToTab?.('messages')}
        delay={300}
      />
      <VendorMetricCard
        title="Schedule"
        value={7}
        icon={Calendar}
        gradient="from-purple-600 to-purple-700"
        onClick={() => onNavigateToTab?.('schedule')}
        delay={450}
      />
    </div>
  );
};

export default MetricCardsGrid;