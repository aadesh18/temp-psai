
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Target, 
  FileText, 
  Zap, 
  Users, 
  Calculator,
  Bell,
  BarChart,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  score?: number;
  count?: number;
  icon: any;
  path: string;
  color: string;
  bgColor: string;
  status: string;
}

interface InsuranceFeaturesGridProps {
  claimReadinessScore: number;
  documentsStored: number;
  activeCompliance: number;
}

const InsuranceFeaturesGrid: React.FC<InsuranceFeaturesGridProps> = ({
  claimReadinessScore,
  documentsStored,
  activeCompliance,
}) => {
  const navigate = useNavigate();

  const features: Feature[] = [
    {
      title: 'Dynamic Claim-Readiness Score™',
      description: 'Property Risk Score for insurance preparedness (300-900)',
      score: claimReadinessScore,
      icon: Target,
      path: '/insurance-optimization/claim-readiness',
      color: 'text-red-400',
      bgColor: 'bg-red-600/10',
      status: 'excellent'
    },
    {
      title: 'Pre-Loss AI Document Locker',
      description: 'Digital fireproof folder with AI tagging',
      count: documentsStored,
      icon: FileText,
      path: '/insurance-optimization/document-locker',
      color: 'text-green-400',
      bgColor: 'bg-green-600/10',
      status: 'active'
    },
    {
      title: 'ClaimTrigger™ Protocol',
      description: 'One-click claim automation',
      icon: Zap,
      path: '/insurance-optimization/claim-trigger',
      color: 'text-orange-400',
      bgColor: 'bg-orange-600/10',
      status: 'ready'
    },
    {
      title: 'Adjuster Collaboration Portal',
      description: 'Reduce friction with adjusters',
      icon: Users,
      path: '/insurance-optimization/adjuster-portal',
      color: 'text-purple-400',
      bgColor: 'bg-purple-600/10',
      status: 'beta'
    },
    {
      title: 'AI Repair & Replacement Estimator',
      description: 'Xactimate-like regional cost data',
      icon: Calculator,
      path: '/insurance-optimization/repair-estimator',
      color: 'text-blue-400',
      bgColor: 'bg-blue-600/10',
      status: 'active'
    },
    {
      title: 'Compliance Watchdog™',
      description: 'Never miss critical deadlines',
      count: activeCompliance,
      icon: Bell,
      path: '/insurance-optimization/compliance',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-600/10',
      status: 'monitoring'
    },
    {
      title: 'Insurance Benchmark Dashboard',
      description: 'Owner-level ROI insights',
      icon: BarChart,
      path: '/insurance-optimization/benchmark',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-600/10',
      status: 'analytics'
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      excellent: { color: 'bg-green-600 text-white', text: 'Excellent' },
      active: { color: 'bg-blue-600 text-white', text: 'Active' },
      ready: { color: 'bg-orange-600 text-white', text: 'Ready' },
      beta: { color: 'bg-purple-600 text-white', text: 'Beta' },
      monitoring: { color: 'bg-red-600 text-white', text: 'Monitoring' },
      analytics: { color: 'bg-cyan-600 text-white', text: 'Analytics' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    return <Badge className={`${config.color} font-medium`}>{config.text}</Badge>;
  };

  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Brain className="h-6 w-6 text-red-400" />
          <span>Revolutionary Insurance Features</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            
            return (
              <div 
                key={index}
                className={`p-6 hover:bg-gray-800/50 cursor-pointer transition-all duration-200 hover:scale-[1.01] group ${
                  index !== features.length - 1 && index % 3 !== 2 ? 'border-r border-gray-700' : ''
                } ${
                  index < features.length - 3 ? 'border-b border-gray-700' : ''
                }`}
                onClick={() => navigate(feature.path)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 ${feature.bgColor} rounded-xl border border-gray-700/50 group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  {getStatusBadge(feature.status)}
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">{feature.description}</p>
                
                {feature.score && (
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-red-400">{feature.score}/900</span>
                    <CheckCircle className="h-5 w-5 text-green-400" />
                  </div>
                )}
                
                {feature.count && (
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-white">{feature.count}</span>
                    <span className="text-sm text-gray-400">items secured</span>
                  </div>
                )}
                
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full bg-gray-800/50 border-red-500/30 text-red-300 hover:bg-red-600/20 hover:border-red-400/50 group-hover:bg-red-600 group-hover:border-red-500 group-hover:text-white transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(feature.path);
                  }}
                >
                  Access Feature
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default InsuranceFeaturesGrid;
