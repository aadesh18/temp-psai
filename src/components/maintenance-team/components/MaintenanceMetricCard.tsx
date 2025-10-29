import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface MaintenanceMetricCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  gradient: string;
  onClick: () => void;
  delay: number;
}

const MaintenanceMetricCard: React.FC<MaintenanceMetricCardProps> = ({
  title,
  value,
  icon: IconComponent,
  gradient,
  onClick,
  delay
}) => {
  return (
    <Card 
      className={`
        group cursor-pointer bg-black/95 border-red-500/30 shadow-3d-red hover:shadow-glow-xl
        hover:scale-110 transition-all duration-500 backdrop-blur-xl
        bg-gradient-to-br ${gradient}
        animate-slide-up overflow-hidden relative
        hover:border-red-400/50 hover:-translate-y-2
        transform-gpu perspective-1000 hover:rotate-x-2 hover:rotate-y-1
        active:scale-105 active:shadow-2xl
        touch-manipulation
      `}
      style={{ 
        animationDelay: `${delay}ms`,
        transformStyle: 'preserve-3d'
      }}
      onClick={onClick}
    >
      {/* 3D Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-500/10 rounded-full group-hover:scale-150 transition-transform duration-700 blur-xl"></div>
      <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-orange-500/10 rounded-full group-hover:scale-125 transition-transform duration-500 blur-lg"></div>
      
      {/* Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
      
      <CardContent className="p-4 relative z-10">
        <div className="flex flex-col items-center text-center space-y-3">
          {/* 3D Icon Container */}
          <div className="relative group-hover:scale-110 transition-transform duration-300">
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-full blur-md opacity-50 animate-pulse-slow`}></div>
            <div className={`relative w-16 h-16 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center shadow-2xl group-hover:shadow-glow transition-all duration-300 border border-white/20`}>
              <IconComponent className="h-8 w-8 text-white drop-shadow-lg" />
              {/* Badge for count */}
              <div className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold shadow-lg border-2 border-white group-hover:scale-110 transition-transform">
                {value}
              </div>
            </div>
          </div>

          {/* Title with Enhanced Typography */}
          <div className="space-y-1">
            <p className="text-sm font-bold text-white drop-shadow-sm group-hover:text-red-100 transition-colors">
              {title}
            </p>
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-red-400/50 to-transparent group-hover:via-red-300 transition-colors"></div>
          </div>
          
          {/* Interactive Indicator */}
          <div className="flex items-center justify-center gap-1 bg-gray-800/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border border-gray-700/50 group-hover:border-red-500/50 transition-colors">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold text-green-400">Tap to view</span>
          </div>
        </div>
      </CardContent>
      
      {/* Click Ripple Effect */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-20 bg-white transition-opacity duration-150 pointer-events-none"></div>
    </Card>
  );
};

export default MaintenanceMetricCard;