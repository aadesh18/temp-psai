import React from 'react';
import { LucideIcon } from 'lucide-react';

interface QuickActionCardProps {
  title: string;
  icon: LucideIcon;
  bgColor: string;
  badge?: string;
  onClick: () => void;
}

const QuickActionCard: React.FC<QuickActionCardProps> = ({
  title,
  icon: Icon,
  bgColor,
  badge,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`${bgColor} backdrop-blur-sm rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 relative overflow-hidden group`}
    >
      <div className="relative z-10">
        <div className="mb-3 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          <Icon className="h-8 w-8 text-white drop-shadow" />
        </div>
        <h3 className="text-white font-semibold text-left text-sm leading-tight drop-shadow">
          {title}
        </h3>
        {badge && (
          <div className="mt-2 inline-block px-2.5 py-1 bg-white/30 backdrop-blur-sm rounded-full text-white text-xs font-bold animate-pulse-slow">
            {badge}
          </div>
        )}
      </div>
      
      {/* Decorative circle with animation */}
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full transition-transform duration-500 group-hover:scale-150 group-hover:rotate-90" />
    </button>
  );
};

export default QuickActionCard;
