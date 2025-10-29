
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import CircularProgress from '@/components/ui/circular-progress';
import { 
  Target, 
  Shield, 
  FileText, 
  Users, 
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Zap,
  Brain
} from 'lucide-react';

const ClaimReadinessScore = () => {
  const [overallScore] = useState(847); // Updated to 300-900 scale
  
  const scoreComponents = [
    {
      category: 'Policy Documentation',
      score: 92,
      weight: 25,
      icon: FileText,
      factors: [
        { name: 'Policy details uploaded', status: 'complete', impact: 'high' },
        { name: 'Coverage limits documented', status: 'complete', impact: 'high' },
        { name: 'Deductible information', status: 'complete', impact: 'medium' },
        { name: 'Endorsements tracked', status: 'incomplete', impact: 'medium' }
      ],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      category: 'Property Documentation',
      score: 89,
      weight: 30,
      icon: Shield,
      factors: [
        { name: 'Property photos (timestamped)', status: 'complete', impact: 'high' },
        { name: 'Floor plans uploaded', status: 'complete', impact: 'high' },
        { name: 'Asset inventory', status: 'partial', impact: 'high' },
        { name: 'Maintenance records', status: 'complete', impact: 'medium' }
      ],
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      category: 'Emergency Preparedness',
      score: 84,
      weight: 20,
      icon: Zap,
      factors: [
        { name: 'Emergency response plans', status: 'complete', impact: 'high' },
        { name: 'Vendor contact database', status: 'complete', impact: 'high' },
        { name: 'Evacuation procedures', status: 'partial', impact: 'medium' },
        { name: 'Communication protocols', status: 'incomplete', impact: 'medium' }
      ],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      category: 'Vendor Network',
      score: 91,
      weight: 15,
      icon: Users,
      factors: [
        { name: 'Preferred vendor agreements', status: 'complete', impact: 'high' },
        { name: 'Response time commitments', status: 'complete', impact: 'medium' },
        { name: 'Insurance verification', status: 'complete', impact: 'high' },
        { name: 'Performance tracking', status: 'complete', impact: 'medium' }
      ],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      category: 'Compliance Tracking',
      score: 78,
      weight: 10,
      icon: Clock,
      factors: [
        { name: 'Regular inspections logged', status: 'complete', impact: 'medium' },
        { name: 'Safety compliance certificates', status: 'partial', impact: 'high' },
        { name: 'Permit documentation', status: 'incomplete', impact: 'medium' },
        { name: 'Regulatory updates tracked', status: 'partial', impact: 'low' }
      ],
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete': return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'partial': return <AlertTriangle className="h-4 w-4 text-yellow-400" />;
      case 'incomplete': return <AlertTriangle className="h-4 w-4 text-red-400" />;
      default: return <AlertTriangle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getImpactBadge = (impact: string) => {
    const impactConfig = {
      high: 'bg-red-600/20 text-red-300 border border-red-500/30',
      medium: 'bg-yellow-600/20 text-yellow-300 border border-yellow-500/30',
      low: 'bg-gray-600/20 text-gray-300 border border-gray-500/30'
    };
    return <Badge className={impactConfig[impact as keyof typeof impactConfig]} variant="outline">{impact}</Badge>;
  };

  const getScoreColor = (score: number) => {
    if (score >= 850) return 'text-green-400';
    if (score >= 800) return 'text-blue-400';
    if (score >= 750) return 'text-yellow-400';
    if (score >= 700) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreGrade = (score: number) => {
    if (score >= 850) return 'Exceptional';
    if (score >= 800) return 'Excellent';
    if (score >= 750) return 'Very Good';
    if (score >= 700) return 'Good';
    if (score >= 650) return 'Fair';
    if (score >= 600) return 'Poor';
    return 'Very Poor';
  };

  // Convert 300-900 scale to percentage for circular progress
  const scorePercentage = ((overallScore - 300) / 600) * 100;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 text-white">
            <Target className="h-8 w-8 text-red-400" />
            Dynamic Claim-Readiness Score™
          </h1>
          <p className="text-gray-300 mt-2">Your Property Risk Score for insurance preparedness (300-900 scale)</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700 text-white border border-red-500/50 shadow-lg">
          <Brain className="h-4 w-4 mr-2" />
          Improve Score
        </Button>
      </div>

      {/* Overall Score Display */}
      <Card className="bg-gray-900/95 border-red-500/30 shadow-3d hover:shadow-3d-hover transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-white">
            <span>Overall Claim-Readiness Score™</span>
            <Badge className="bg-red-600/20 text-red-300 border border-red-500/30">Updated 2 hours ago</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <CircularProgress 
                value={scorePercentage} 
                color="#ef4444" 
                size={200}
                strokeWidth={12}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className={`text-4xl font-bold ${getScoreColor(overallScore)}`}>{overallScore}</div>
                  <div className="text-sm text-gray-400 mb-1">300-900 Scale</div>
                  <div className="text-lg font-semibold text-red-400">{getScoreGrade(overallScore)}</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-gray-800/80 rounded-lg border border-gray-700/50 backdrop-blur-sm">
              <div className="text-2xl font-bold text-green-400">96%</div>
              <div className="text-sm text-gray-300">Claims Approved</div>
            </div>
            <div className="p-4 bg-gray-800/80 rounded-lg border border-gray-700/50 backdrop-blur-sm">
              <div className="text-2xl font-bold text-blue-400">12 days</div>
              <div className="text-sm text-gray-300">Avg Processing</div>
            </div>
            <div className="p-4 bg-gray-800/80 rounded-lg border border-gray-700/50 backdrop-blur-sm">
              <div className="text-2xl font-bold text-orange-400">+23%</div>
              <div className="text-sm text-gray-300">Higher Payouts</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Score Components */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {scoreComponents.map((component, index) => {
          const IconComponent = component.icon;
          
            return (
              <Card key={index} className="bg-gray-900/95 border-gray-700/50 shadow-3d hover:shadow-3d-hover transition-all duration-300 hover:scale-[1.02]">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-gray-800/80 rounded-xl border border-gray-700/50">
                        <IconComponent className={`h-6 w-6 ${component.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white">{component.category}</CardTitle>
                        <p className="text-sm text-gray-400">Weight: {component.weight}%</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${getScoreColor(component.score)}`}>
                        {component.score}
                      </div>
                      <div className="text-sm text-gray-400">/ 100</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Progress value={component.score} className="mb-4 h-2" />
                  
                  <div className="space-y-3">
                    {component.factors.map((factor, factorIndex) => (
                      <div key={factorIndex} className="flex items-center justify-between p-3 bg-gray-800/60 rounded-lg border border-gray-700/30 backdrop-blur-sm">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(factor.status)}
                          <span className="text-sm font-medium text-gray-200">{factor.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {getImpactBadge(factor.impact)}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full mt-4 bg-gray-800/50 border-red-500/30 text-red-300 hover:bg-red-600/20 hover:border-red-400/50 hover:text-red-200 transition-all duration-200"
                    size="sm"
                  >
                    Improve This Category
                  </Button>
                </CardContent>
              </Card>
          );
        })}
      </div>

      {/* Improvement Recommendations */}
      <Card className="bg-gray-900/95 border-gray-700/50 shadow-3d hover:shadow-3d-hover transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <TrendingUp className="h-5 w-5 text-green-400" />
            AI-Powered Improvement Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-red-600/10 rounded-lg border border-red-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="h-5 w-5 text-red-400" />
                <span className="font-semibold text-red-300">High Priority</span>
                <Badge className="bg-red-600/20 text-red-300 border border-red-500/30">+25 points potential</Badge>
              </div>
              <p className="text-red-200 mb-3">
                Upload safety compliance certificates to improve Compliance Tracking score
              </p>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white border border-red-500/30 shadow-md">
                Upload Certificates
              </Button>
            </div>
            
            <div className="p-4 bg-yellow-600/10 rounded-lg border border-yellow-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="h-5 w-5 text-yellow-400" />
                <span className="font-semibold text-yellow-300">Medium Priority</span>
                <Badge className="bg-yellow-600/20 text-yellow-300 border border-yellow-500/30">+15 points potential</Badge>
              </div>
              <p className="text-yellow-200 mb-3">
                Complete asset inventory to strengthen Property Documentation
              </p>
              <Button size="sm" className="bg-yellow-600/80 hover:bg-yellow-600 text-black font-semibold border border-yellow-500/50 shadow-md">
                Complete Inventory
              </Button>
            </div>
            
            <div className="p-4 bg-blue-600/10 rounded-lg border border-blue-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="h-5 w-5 text-blue-400" />
                <span className="font-semibold text-blue-300">Opportunity</span>
                <Badge className="bg-blue-600/20 text-blue-300 border border-blue-500/30">+10 points potential</Badge>
              </div>
              <p className="text-blue-200 mb-3">
                Document communication protocols for emergency preparedness
              </p>
              <Button size="sm" className="bg-blue-600/80 hover:bg-blue-600 text-white font-semibold border border-blue-500/50 shadow-md">
                Add Protocols
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClaimReadinessScore;
