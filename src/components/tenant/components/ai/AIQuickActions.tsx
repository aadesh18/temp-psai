import React from 'react';
import { Button } from '@/components/ui/button';
import { Wrench, Calendar, DollarSign, MessageSquare, Users, Phone } from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  prompt: string;
}

interface AIQuickActionsProps {
  onActionClick: (prompt: string) => void;
}

const AIQuickActions: React.FC<AIQuickActionsProps> = ({ onActionClick }) => {
  const quickActions: QuickAction[] = [
    {
      id: 'maintenance',
      label: 'Report Issue',
      icon: <Wrench className="w-4 h-4" />,
      prompt: 'I need to report a maintenance issue',
    },
    {
      id: 'amenity',
      label: 'Amenity Hours',
      icon: <Calendar className="w-4 h-4" />,
      prompt: 'What are the amenity hours?',
    },
    {
      id: 'rent',
      label: 'Pay Rent',
      icon: <DollarSign className="w-4 h-4" />,
      prompt: 'How do I pay my rent?',
    },
    {
      id: 'requests',
      label: 'My Requests',
      icon: <MessageSquare className="w-4 h-4" />,
      prompt: 'Show me my maintenance requests',
    },
    {
      id: 'events',
      label: 'Events',
      icon: <Users className="w-4 h-4" />,
      prompt: 'What community events are coming up?',
    },
    {
      id: 'contact',
      label: 'Contact Manager',
      icon: <Phone className="w-4 h-4" />,
      prompt: 'How do I contact the property manager?',
    },
  ];

  return (
    <div className="mb-6">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {quickActions.map((action) => (
          <Button
            key={action.id}
            variant="outline"
            size="sm"
            className="flex-shrink-0 bg-white/10 border-white/20 text-white hover:bg-white/20 gap-2"
            onClick={() => onActionClick(action.prompt)}
          >
            {action.icon}
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default AIQuickActions;
