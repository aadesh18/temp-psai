
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import CircularProgress from '@/components/ui/circular-progress';
import { TrendingUp, LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number | string;
  format: 'percentage' | 'score' | 'count' | 'default';
  icon: LucideIcon;
  color: string;
  gradient: string;
  bgGradient: string;
  trend: string;
  description: string;
  scale?: string;
  onClick?: (event: React.MouseEvent) => void;
  index: number;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  format,
  icon: IconComponent,
  color,
  gradient,
  bgGradient,
  trend,
  description,
  scale,
  onClick,
  index
}) => {
  const renderMetricVisual = () => {
    if (format === 'percentage') {
      return (
        <CircularProgress 
          value={Number(value)} 
          color={color} 
          size={60}
          strokeWidth={4}
          className="md:w-[90px] md:h-[90px]"
        />
      );
    }

    if (format === 'score') {
      return (
        <div className="relative">
          <CircularProgress 
            value={((Number(value) - 300) / 600) * 100} 
            color={color} 
            size={60}
            strokeWidth={4}
            className="md:w-[90px] md:h-[90px]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-sm md:text-xl font-bold text-white">{value}</div>
              <div className="text-[10px] md:text-xs text-gray-400 hidden md:block">{scale}</div>
            </div>
          </div>
        </div>
      );
    }

    if (format === 'count') {
      return (
        <div className={`w-12 h-12 md:w-24 md:h-24 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center shadow-xl group-hover:shadow-glow transition-all duration-300 relative`}>
          <IconComponent className="h-6 w-6 md:h-10 md:w-10 text-white" />
          <div className="absolute -top-2 -right-2 bg-white text-orange-600 rounded-full w-6 h-6 md:w-8 md:h-8 flex items-center justify-center text-xs md:text-sm font-bold shadow-lg">
            {value}
          </div>
        </div>
      );
    }

    return (
      <div className={`w-12 h-12 md:w-24 md:h-24 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center shadow-xl group-hover:shadow-glow transition-all duration-300`}>
        <IconComponent className="h-6 w-6 md:h-10 md:w-10 text-white" />
      </div>
    );
  };

  return (
    <Card 
      className={`
        group relative overflow-hidden border-none
        ${onClick ? 'cursor-pointer' : ''}
        animate-slide-up
      `}
      style={{ animationDelay: `${index * 50}ms` }}
      onClick={onClick}
    >
      {/* Vibrant gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-100 transition-all duration-300 group-hover:opacity-90`} />
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent_50%)]" />
      
      <CardContent className="p-6 relative">
        <div className="flex items-center gap-4">
          {/* Icon with white background */}
          <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl flex-shrink-0 shadow-md group-hover:shadow-lg group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300 border border-white/30">
            <IconComponent className="h-5 w-5 text-white" />
          </div>
          
          {/* Metric Info - All white text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white/90 mb-1 font-semibold tracking-wide">{title}</p>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl md:text-3xl font-bold text-white group-hover:scale-105 transition-transform drop-shadow-sm">
                {value}{format === 'percentage' ? '%' : ''}
              </span>
              <div className="flex items-center gap-1 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/30">
                <TrendingUp className="h-3 w-3" />
                <span>{trend}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MetricCard;
