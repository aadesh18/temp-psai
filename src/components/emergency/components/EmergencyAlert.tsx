import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AlertTriangle, MapPin, CheckCircle, Brain, Phone, DollarSign, Users, Shield } from 'lucide-react';
import { EmergencyEvent } from '@/hooks/useEmergencyData';
import { getSeverityColor, getBusinessImpactColor, formatEmergencyType } from '../utils/emergencyHelpers';

interface EmergencyAlertProps {
  emergency: EmergencyEvent;
}

const EmergencyAlert: React.FC<EmergencyAlertProps> = ({ emergency }) => {
  return (
    <Card className="border-gray-300 bg-gradient-to-r from-gray-600 to-gray-700">
      <CardHeader className="px-4 sm:px-6">
        <CardTitle className="flex items-center gap-2 text-foreground text-sm sm:text-base">
          <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6 animate-pulse flex-shrink-0" />
          <span className="truncate">CRITICAL EMERGENCY - AI ORCHESTRATOR ACTIVE</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:gap-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg sm:text-2xl font-bold text-foreground flex items-center gap-2 mb-2">
                    <span className="truncate">{formatEmergencyType(emergency.type)}</span>
                    <Badge className={`${getSeverityColor(emergency.severity)} flex-shrink-0`}>
                      {emergency.severity.toUpperCase()}
                    </Badge>
                  </h3>
                  <p className="text-gray-200 flex items-start gap-2 text-sm sm:text-base">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span className="break-words">{emergency.location}</span>
                  </p>
                </div>
                <div className="text-center sm:text-right">
                  <div className="text-base sm:text-lg font-bold text-foreground">Step {emergency.currentStep}/{emergency.totalSteps}</div>
                  <Badge className={`${getBusinessImpactColor(emergency.businessImpact)} mt-1`}>
                    {emergency.businessImpact} impact
                  </Badge>
                </div>
              </div>

              <Progress value={(emergency.currentStep / emergency.totalSteps) * 100} className="h-2 sm:h-3" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base text-foreground">
                    <Brain className="h-4 w-4 text-purple-300" />
                    AI Orchestrator Actions
                  </h4>
                  <div className="space-y-2">
                    {emergency.aiRecommendations.map((rec, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs sm:text-sm">
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="break-words text-gray-200">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base text-foreground">
                    <Shield className="h-4 w-4 text-blue-300" />
                    Emergency Status
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 text-gray-200">
                      <Users className="h-3 w-3 sm:h-4 sm:w-4 text-orange-400" />
                      <span>{emergency.vendorsDispatched} vendors</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-200">
                      <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-green-400" />
                      <span>{emergency.costEstimate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-200">
                      <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400" />
                      <span>{emergency.insuranceNotified ? 'Insurance notified' : 'Awaiting notification'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-200">
                      <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 text-red-400" />
                      <span>ETA: {emergency.estimatedResolutionTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmergencyAlert;