
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, Zap, DollarSign, Brain, Eye, FileText, Flame } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  route: string;
  status: string;
  score: number;
}

const FeaturesGrid = () => {
  const navigate = useNavigate();

  const revolutionaryFeatures: Feature[] = [
    {
      title: 'FEMA Business Ready Hub',
      description: 'Official FEMA certification with AI-powered assessment wizard',
      icon: Shield,
      color: 'text-blue-400',
      bgColor: 'bg-blue-600/10',
      route: '/loss-control/fema',
      status: 'certified',
      score: 94
    },
    {
      title: 'NFPA Compliance Matrix',
      description: 'Complete fire protection standards compliance tracking',
      icon: Zap,
      color: 'text-red-400',
      bgColor: 'bg-red-600/10',
      route: '/loss-control/nfpa',
      status: 'in-progress',
      score: 78
    },
    {
      title: 'Wildfire Compliance Standards',
      description: 'Comprehensive wildfire protection and WUI compliance',
      icon: Flame,
      color: 'text-orange-400',
      bgColor: 'bg-orange-600/10',
      route: '/loss-control/wildfire',
      status: 'active',
      score: 76
    },
    {
      title: 'Premium Reduction Calculator',
      description: 'Real-time insurance premium savings calculation',
      icon: DollarSign,
      color: 'text-green-400',
      bgColor: 'bg-green-600/10',
      route: '/loss-control/calculator',
      status: 'active',
      score: 89
    },
    {
      title: 'AI Risk Assessment',
      description: 'Predictive analytics and continuous monitoring',
      icon: Brain,
      color: 'text-purple-400',
      bgColor: 'bg-purple-600/10',
      route: '/loss-control/assessment',
      status: 'monitoring',
      score: 92
    },
    {
      title: 'Digital Twin Modeling',
      description: '3D visualization with VR/AR inspection capabilities',
      icon: Eye,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-600/10',
      route: '/loss-control/modeling',
      status: 'revolutionary',
      score: 85
    },
    {
      title: 'Compliance Reports',
      description: 'Automated documentation and certification packages',
      icon: FileText,
      color: 'text-orange-400',
      bgColor: 'bg-orange-600/10',
      route: '/loss-control/reports',
      status: 'ready',
      score: 96
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'certified': return 'bg-green-600 text-white';
      case 'in-progress': return 'bg-yellow-600 text-white';
      case 'active': return 'bg-blue-600 text-white';
      case 'monitoring': return 'bg-purple-600 text-white';
      case 'revolutionary': return 'bg-indigo-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {revolutionaryFeatures.map((feature, index) => (
        <Card key={index} className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 ${feature.bgColor} rounded-xl border border-gray-700/50 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getStatusColor(feature.status)}>
                  {feature.status}
                </Badge>
                <Badge variant="outline" className="bg-gray-800 text-gray-300 border-gray-600">
                  {feature.score}%
                </Badge>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
              {feature.title}
            </h3>
            
            <p className="text-gray-300 mb-6 leading-relaxed">{feature.description}</p>
            
            <Button 
              onClick={() => navigate(feature.route)}
              className="w-full bg-gray-800 border border-gray-600 hover:bg-gray-700 text-white group-hover:bg-red-600 group-hover:border-red-500 transition-all"
            >
              Access Feature
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FeaturesGrid;
