
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  Target, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle,
  Zap,
  Star,
  ArrowRight,
  Brain
} from 'lucide-react';

const InsuranceOptimizationHighlight = () => {
  const navigate = useNavigate();

  const kpis = [
    {
      title: 'Claim-Readiness Score™',
      value: 847,
      unit: '/900',
      trend: '+38 points',
      icon: Target,
      color: 'text-red-400',
      bgGradient: 'from-red-500 to-red-600',
      description: 'Property Risk Score for Insurance'
    },
    {
      title: 'Claims Approved',
      value: 96,
      unit: '%',
      trend: '+23% vs industry',
      icon: CheckCircle,
      color: 'text-green-400',
      bgGradient: 'from-green-500 to-green-600',
      description: 'Industry avg: 73%'
    },
    {
      title: 'Processing Time',
      value: 12,
      unit: ' days',
      trend: '67% faster',
      icon: Clock,
      color: 'text-orange-400',
      bgGradient: 'from-orange-500 to-orange-600',
      description: 'Industry avg: 45 days'
    },
    {
      title: 'Annual ROI',
      value: 127,
      unit: 'K',
      trend: '+$127K recovered',
      icon: DollarSign,
      color: 'text-yellow-400',
      bgGradient: 'from-gray-800 to-black',
      description: 'Additional recoveries'
    }
  ];

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl lg:text-2xl font-bold text-gray-900 flex items-center gap-2">
                  Property Risk Scoring - Dynamic Claim-Readiness Score™
                  <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200">
                    <Star className="h-3 w-3 mr-1" />
                    Industry First
                  </Badge>
                </CardTitle>
                <p className="text-gray-600 text-sm lg:text-base">
                  AI-powered claim optimization delivering unprecedented results vs traditional PropTech
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={() => navigate('/insurance-optimization/claim-trigger')}
              variant="outline"
            >
              <Zap className="h-4 w-4 mr-2" />
              Emergency Claim
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {kpis.map((kpi, index) => {
            const IconComponent = kpi.icon;
            
            return (
              <div 
                key={index}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 bg-gradient-to-br ${kpi.bgGradient} rounded-lg`}>
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 font-medium">{kpi.description}</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-gray-900">
                      {kpi.unit === 'K' ? '$' : ''}{kpi.value}{kpi.unit}
                    </span>
                  </div>
                  
                  <div className="text-xs font-medium text-gray-600">{kpi.title}</div>
                  
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600 font-semibold">{kpi.trend}</span>
                  </div>
                  
                  {kpi.unit === '/900' && (
                    <Progress value={((kpi.value - 300) / 600) * 100} className="h-1.5 mt-2" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Revolutionary Features Showcase */}
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Brain className="h-5 w-5 text-red-500" />
            Revolutionary Differentiation vs Traditional PropTech
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-700 text-sm">Traditional PropTech Limitations</h4>
              <div className="space-y-2">
                {[
                  'Basic work order systems',
                  'Manual insurance documentation',
                  'Reactive emergency response',
                  'Generic maintenance logs'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-red-600 text-sm">PropertyShield AI Advantages</h4>
              <div className="space-y-2">
                {[
                  'End-to-end risk and recovery coordination',
                  'Pre-configured smart claim workflows',
                  'Proactive AI-powered risk scoring',
                  'Legally defensible timestamped proof chains'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InsuranceOptimizationHighlight;
