import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Calendar, Wrench, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HorizontalScrollButtons: React.FC = () => {
  const navigate = useNavigate();

  const buttons = [
    {
      id: 'emergency-response',
      label: 'AI Emergency Response',
      icon: Brain,
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600',
      textColor: 'text-white',
      minWidth: 'min-w-[180px] sm:min-w-[200px]',
      onClick: () => navigate('/emergency-response'),
    },
    {
      id: 'work-orders',
      label: 'Work Orders',
      icon: Wrench,
      color: 'bg-accent',
      hoverColor: 'hover:bg-accent/90',
      textColor: 'text-accent-foreground',
      minWidth: 'min-w-[140px] sm:min-w-[160px]',
      onClick: () => navigate('/work-orders'),
    },
    {
      id: 'calendar',
      label: 'Smart Calendar',
      icon: Calendar,
      color: 'bg-emerald-500',
      hoverColor: 'hover:bg-emerald-600',
      textColor: 'text-white',
      minWidth: 'min-w-[140px] sm:min-w-[160px]',
      onClick: () => navigate('/calendar'),
    },
    {
      id: 'documents',
      label: 'AI Documents',
      icon: FileText,
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600',
      textColor: 'text-white',
      minWidth: 'min-w-[140px] sm:min-w-[160px]',
      onClick: () => navigate('/documents'),
    },
  ];

  return (
    <div className="w-full overflow-hidden -mx-4 px-4">
      <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide">
        {buttons.map((button) => {
          const Icon = button.icon;
          return (
            <Button
              key={button.id}
              onClick={button.onClick}
              className={`
                flex-shrink-0 h-24 ${button.minWidth}
                flex flex-col items-center justify-center gap-2
                ${button.color} ${button.hoverColor} ${button.textColor}
                rounded-xl transition-all duration-300 border-none
                hover:shadow-lg hover:shadow-black/10 hover:scale-[1.02]
                active:scale-[0.98]
              `}
              variant="ghost"
            >
              <Icon className="h-6 w-6" />
              <span className="text-sm font-semibold tracking-wide">{button.label}</span>
            </Button>
          );
        })}
      </div>
      
      {/* Custom scrollbar styles using regular CSS */}
      <style>
        {`
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </div>
  );
};

export default HorizontalScrollButtons;
