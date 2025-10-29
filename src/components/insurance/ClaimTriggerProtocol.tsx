
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Zap, AlertTriangle, FileText, Shield, Clock, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import IncidentForm from './claim-trigger/IncidentForm';
import AutomationPreview from './claim-trigger/AutomationPreview';
import ProcessingStatus from './claim-trigger/ProcessingStatus';
import ClaimResults from './claim-trigger/ClaimResults';
import { GeneratedClaim } from './claim-trigger/types';

const ClaimTriggerProtocol = () => {
  const { toast } = useToast();
  const [incidentType, setIncidentType] = useState('');
  const [severity, setSeverity] = useState('');
  const [description, setDescription] = useState('');
  const [isTriggered, setIsTriggered] = useState(false);
  const [generatedClaim, setGeneratedClaim] = useState<GeneratedClaim | null>(null);

  const handleTriggerClaim = () => {
    if (!incidentType || !severity || !description.trim()) {
      toast({
        title: "Missing Information",
        description: "Please complete all required fields before triggering the claim.",
        variant: "destructive"
      });
      return;
    }

    // Simulate AI processing
    setIsTriggered(true);
    
    setTimeout(() => {
      setGeneratedClaim({
        claimNumber: `CLM-${Date.now()}`,
        timestamp: new Date().toISOString(),
        estimatedValue: incidentType === 'fire' ? '$45,000' : incidentType === 'water' ? '$18,500' : '$12,000',
        priority: severity === 'catastrophic' ? 'Emergency' : severity === 'major' ? 'High' : 'Standard',
        documentsGenerated: 8,
        vendorsNotified: 3,
        adjustersContacted: 1
      });
      
      toast({
        title: "ClaimTrigger™ Activated",
        description: "Your claim has been automatically filed and all stakeholders notified.",
      });
    }, 3000);
  };

  const quickStats = [
    {
      title: 'Average Response Time',
      value: '2.3 minutes',
      icon: Clock,
      description: 'From trigger to claim filing'
    },
    {
      title: 'Success Rate',
      value: '99.7%',
      icon: CheckCircle,
      description: 'Claims successfully processed'
    },
    {
      title: 'Documents Generated',
      value: '15+',
      icon: FileText,
      description: 'Automatic documentation'
    },
    {
      title: 'Carriers Supported',
      value: '50+',
      icon: Shield,
      description: 'Pre-configured templates'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-gradient-to-br from-red-500 to-orange-600 rounded-3xl shadow-2xl border-2 border-red-400/30">
              <Zap className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            ClaimTrigger™ Protocol
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Revolutionary one-click claim automation for instant emergency response
          </p>
          
          {!isTriggered && (
            <div className="pt-4">
              <Button 
                onClick={handleTriggerClaim}
                className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-700 hover:via-red-800 hover:to-red-900 text-white border-2 border-red-400/50 shadow-2xl hover:shadow-red-500/25 font-bold text-lg px-12 py-6 h-auto rounded-2xl transform hover:scale-105 transition-all duration-300"
                size="lg"
              >
                <Zap className="h-6 w-6 mr-3 drop-shadow-sm" />
                <span className="drop-shadow-sm">TRIGGER EMERGENCY CLAIM</span>
              </Button>
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-gray-900/95 border border-red-500/20 rounded-2xl p-6 backdrop-blur-xl shadow-2xl hover:shadow-red-500/10 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-3 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl border border-red-400/30">
                    <IconComponent className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.description}</div>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-200">{stat.title}</h3>
              </div>
            );
          })}
        </div>

        {/* Emergency Alert */}
        {!isTriggered && (
          <Alert className="border-red-400/50 bg-gradient-to-r from-red-950/50 to-orange-950/50 backdrop-blur-xl shadow-2xl border-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <AlertDescription className="text-red-200 font-medium text-base">
              <strong className="text-red-300">Emergency Protocol Ready:</strong> Complete the incident details below and click "TRIGGER EMERGENCY CLAIM" to activate automatic claim filing and stakeholder notification.
            </AlertDescription>
          </Alert>
        )}

        {/* Main Content */}
        {!isTriggered ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div className="bg-gray-900/95 border border-red-500/20 rounded-2xl backdrop-blur-xl shadow-2xl">
              <IncidentForm
                incidentType={incidentType}
                severity={severity}
                description={description}
                onIncidentTypeChange={setIncidentType}
                onSeverityChange={setSeverity}
                onDescriptionChange={setDescription}
              />
            </div>
            <div className="bg-gray-900/95 border border-red-500/20 rounded-2xl backdrop-blur-xl shadow-2xl">
              <AutomationPreview isTriggered={isTriggered} />
            </div>
          </div>
        ) : (
          /* Processing and Results */
          <div className="space-y-8">
            <div className="bg-gray-900/95 border border-orange-500/30 rounded-2xl backdrop-blur-xl shadow-2xl">
              <ProcessingStatus isTriggered={isTriggered} />
            </div>
            {generatedClaim && (
              <div className="bg-gray-900/95 border border-green-500/30 rounded-2xl backdrop-blur-xl shadow-2xl">
                <ClaimResults generatedClaim={generatedClaim} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClaimTriggerProtocol;
