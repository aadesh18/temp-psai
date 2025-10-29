import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, FileText, Clock, User, AlertTriangle, Download } from 'lucide-react';
import { getEmergencyPlanById, getPropertyById } from '@/data/mock-data';
import { generateEmergencyPlanPDF } from '@/utils/pdfGenerator';
import { useToast } from '@/hooks/use-toast';

const EmergencyPlanView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const plan = id ? getEmergencyPlanById(id) : null;
  const property = plan ? getPropertyById(plan.propertyId) : null;

  const handleDownloadPDF = async () => {
    if (!plan || !property) {
      toast({
        title: "Error",
        description: "Emergency plan data not found",
        variant: "destructive",
      });
      return;
    }

    try {
      // Show loading toast
      toast({
        title: "Generating Emergency Plan",
        description: "Please wait while we prepare your download...",
      });

      const planData = {
        name: `${property.name} - ${plan.type.charAt(0).toUpperCase() + plan.type.slice(1)} Emergency Plan`,
        type: plan.type,
        steps: plan.steps
      };

      console.log('Initiating PDF download for:', planData.name);
      
      // Generate and download the PDF
      const result = generateEmergencyPlanPDF(planData);
      
      if (result && result.success) {
        toast({
          title: "Download Started",
          description: "Emergency plan downloaded successfully! Check your Downloads folder.",
        });
      } else {
        throw new Error('Download failed');
      }
    } catch (error) {
      console.error('PDF download error:', error);
      toast({
        title: "Download Failed",
        description: "There was an error downloading the emergency plan. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!plan) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => navigate('/emergency-plans')}
            className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Emergency Plans
          </Button>
        </div>
        
        <Card className="shadow-3d hover:shadow-3d-hover">
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h2 className="text-xl font-medium mb-2 text-white">Emergency Plan Not Found</h2>
            <p className="text-gray-400 mb-6">The emergency plan you're looking for doesn't exist or has been removed.</p>
            <Button 
              onClick={() => navigate('/emergency-plans')}
              className="bg-red-600 hover:bg-red-700 shadow-3d-red hover:shadow-3d-red-hover"
            >
              View All Plans
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-600 text-white';
      case 'medium': return 'bg-yellow-600 text-white';
      case 'low': return 'bg-green-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          onClick={() => navigate('/emergency-plans')}
          className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Emergency Plans
        </Button>
        
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-white mb-2 capitalize">
            {plan.type} Emergency Plan
          </h1>
          <p className="text-gray-300 text-lg">
            {property ? property.name : 'Unknown Property'}
          </p>
        </div>
        
        <Button 
          onClick={handleDownloadPDF}
          className="bg-red-600 hover:bg-red-700 shadow-3d-red hover:shadow-3d-red-hover"
        >
          <Download className="h-4 w-4 mr-2" />
          Download Emergency Plan
        </Button>
      </div>

      {/* Plan Info */}
      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-white">
            <span className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-red-400" />
              Plan Overview
            </span>
            <Badge className="bg-blue-600 text-white">
              {plan.steps.length} Steps
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-white">Plan Type</h4>
              <p className="text-gray-300 capitalize">{plan.type}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-white">Property</h4>
              <p className="text-gray-300">{property ? property.name : 'Unknown'}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-white">Last Updated</h4>
              <p className="text-gray-300">{new Date(plan.updatedAt).toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Steps */}
      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            Emergency Response Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {plan.steps.map((step, index) => (
              <div 
                key={step.id}
                className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-white">{step.title}</h4>
                      <Badge className={getPriorityColor(step.priority)}>
                        {step.priority}
                      </Badge>
                    </div>
                    <p className="text-gray-300 mb-3">{step.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      {step.responsibility && (
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span>{step.responsibility}</span>
                        </div>
                      )}
                      {step.estimatedTime && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{step.estimatedTime}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyPlanView;
