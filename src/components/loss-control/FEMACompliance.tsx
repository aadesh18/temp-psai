
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, AlertCircle, Clock, Shield, FileText, Award, Brain, Zap } from 'lucide-react';

const FEMACompliance = () => {
  const [assessmentProgress] = useState(78);
  const [completedSections] = useState(12);
  const [totalSections] = useState(15);

  const assessmentSections = [
    { id: 1, title: 'Business Continuity Planning', status: 'completed', score: 95, critical: true },
    { id: 2, title: 'Emergency Communication Systems', status: 'completed', score: 88, critical: true },
    { id: 3, title: 'Hazard Identification & Risk Assessment', status: 'completed', score: 92, critical: true },
    { id: 4, title: 'Business Impact Analysis', status: 'completed', score: 85, critical: false },
    { id: 5, title: 'Recovery Strategies', status: 'in-progress', score: 67, critical: true },
    { id: 6, title: 'Plan Development & Implementation', status: 'in-progress', score: 72, critical: false },
    { id: 7, title: 'Testing & Exercises', status: 'pending', score: 0, critical: true },
    { id: 8, title: 'Program Improvement', status: 'pending', score: 0, critical: false }
  ];

  const aiRecommendations = [
    {
      priority: 'high',
      category: 'Recovery Strategies',
      issue: 'Backup facility arrangements need documentation',
      solution: 'Establish formal agreements with alternative facilities',
      impact: '+8% compliance score'
    },
    {
      priority: 'medium',
      category: 'Testing & Exercises',
      issue: 'No tabletop exercises conducted in last 12 months',
      solution: 'Schedule quarterly emergency response drills',
      impact: '+12% compliance score'
    },
    {
      priority: 'low',
      category: 'Documentation',
      issue: 'Plan review dates need updating',
      solution: 'Implement automated review scheduling',
      impact: '+3% compliance score'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Shield className="h-8 w-8" />
            FEMA Business Ready Certification
          </h1>
          <p className="text-white/80">Official federal certification for business continuity</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-blue-100 text-blue-800">
            Assessment in Progress
          </Badge>
          <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
            <Award className="h-4 w-4 mr-2" />
            Submit for Certification
          </Button>
        </div>
      </div>

      {/* Progress Overview */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            Assessment Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Overall Completion</span>
              <span className="text-2xl font-bold text-blue-600">{assessmentProgress}%</span>
            </div>
            <Progress value={assessmentProgress} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-green-600">{completedSections}</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
              <div>
                <div className="text-lg font-bold text-yellow-600">{totalSections - completedSections}</div>
                <div className="text-xs text-muted-foreground">Remaining</div>
              </div>
              <div>
                <div className="text-lg font-bold text-blue-600">{totalSections}</div>
                <div className="text-xs text-muted-foreground">Total Sections</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assessment Sections */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Assessment Sections
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {assessmentSections.map((section) => (
              <div key={section.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  {getStatusIcon(section.status)}
                  <div>
                    <div className="font-medium flex items-center gap-2">
                      {section.title}
                      {section.critical && (
                        <Badge variant="outline" className="text-xs">Critical</Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Section {section.id} • Score: {section.score}%
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getStatusColor(section.status)}>
                    {section.status.replace('-', ' ')}
                  </Badge>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={section.status === 'pending'}
                  >
                    {section.status === 'completed' ? 'Review' : 
                     section.status === 'in-progress' ? 'Continue' : 'Start'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            AI-Powered Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {aiRecommendations.map((rec, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getPriorityColor(rec.priority)}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {rec.category}
                      </Badge>
                      <Badge className={`text-xs ${
                        rec.priority === 'high' ? 'bg-red-500 text-white' :
                        rec.priority === 'medium' ? 'bg-yellow-500 text-white' :
                        'bg-blue-500 text-white'
                      }`}>
                        {rec.priority} priority
                      </Badge>
                    </div>
                    <div className="font-medium text-sm mb-1">{rec.issue}</div>
                    <div className="text-sm text-muted-foreground mb-2">{rec.solution}</div>
                    <div className="text-xs font-medium text-green-600">{rec.impact}</div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Zap className="h-3 w-3 mr-1" />
                    Apply Fix
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certification Benefits */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Award className="h-5 w-5" />
            FEMA Business Ready Benefits
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-blue-800 mb-3">Insurance Benefits</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Up to 25% premium reduction
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Priority claim processing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Enhanced coverage terms
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Reduced deductibles
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-800 mb-3">Business Benefits</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Federal recognition certificate
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Enhanced reputation & credibility
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Improved tenant confidence
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Competitive advantage
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FEMACompliance;
