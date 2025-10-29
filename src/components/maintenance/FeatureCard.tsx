
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  status: string;
  insights: number;
  onNavigate: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon: Icon,
  color,
  status,
  insights,
  onNavigate
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'advanced': return 'bg-indigo-100 text-indigo-800';
      case 'live': return 'bg-red-100 text-red-800';
      case 'enhanced': return 'bg-blue-100 text-blue-800';
      case 'optimized': return 'bg-green-100 text-green-800';
      case 'intelligent': return 'bg-orange-100 text-orange-800';
      case 'monitoring': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="bg-gray-900/95 border-red-500/20 backdrop-blur-sm shadow-3d hover:shadow-3d-hover transition-all duration-300 hover:scale-105 cursor-pointer group">
      <CardContent className="p-0">
        <Button
          onClick={onNavigate}
          className={`${color} w-full h-full text-white p-6 flex-col items-start text-left rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300`}
        >
          <div className="flex items-center justify-between w-full mb-4">
            <Icon className="h-8 w-8" />
            <div className="flex items-center gap-2">
              <Badge className={getStatusColor(status)}>
                {status}
              </Badge>
              {insights > 0 && (
                <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                  {insights} insights
                </Badge>
              )}
            </div>
          </div>
          
          <div className="space-y-2 w-full">
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-sm opacity-90 leading-relaxed">{description}</p>
          </div>
        </Button>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
