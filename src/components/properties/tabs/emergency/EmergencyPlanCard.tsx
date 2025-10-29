
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface EmergencyPlan {
  id: string;
  type: string;
  steps: Array<{
    id: string;
    title: string;
    description: string;
    priority: string;
    responsibility?: string;
    estimatedTime?: string;
  }>;
  updatedAt: string;
}

interface EmergencyPlanCardProps {
  plan: EmergencyPlan;
  onView: (planId: string) => void;
  onDownloadPDF: (planId: string) => void;
}

const EmergencyPlanCard: React.FC<EmergencyPlanCardProps> = ({
  plan,
  onView,
  onDownloadPDF
}) => {
  return (
    <div className="p-6 hover:bg-white/5 cursor-pointer transition-colors duration-200">
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-semibold capitalize text-white">{plan.type} Emergency Plan</h4>
        <Badge variant="outline" className="border-white/20 text-white/80">
          {plan.steps.length} Steps
        </Badge>
      </div>
      <p className="text-sm text-white/60 mb-4">
        Last updated: {new Date(plan.updatedAt).toLocaleDateString()}
      </p>
      <div className="flex gap-2">
        <Button 
          size="sm" 
          variant="outline" 
          className="border-white/20 text-white hover:bg-white/10"
          onClick={() => onView(plan.id)}
        >
          View
        </Button>
        <Button 
          size="sm" 
          variant="outline" 
          className="border-white/20 text-white hover:bg-white/10"
          onClick={() => onDownloadPDF(plan.id)}
        >
          Download PDF
        </Button>
      </div>
    </div>
  );
};

export default EmergencyPlanCard;
