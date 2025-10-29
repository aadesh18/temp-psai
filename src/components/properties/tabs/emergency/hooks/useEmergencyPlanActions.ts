
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { getEmergencyPlanById } from '@/data/mock-data';
import { generateEmergencyPlanPDF } from '@/utils/pdfGenerator';

interface Property {
  id: string;
  name: string;
}

export const useEmergencyPlanActions = (property: Property) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCreatePlan = () => {
    navigate('/emergency-plan-builder');
  };

  const handleCreateFirstPlan = () => {
    navigate('/emergency-plan-builder');
  };

  const handleViewPlan = (planId: string) => {
    navigate(`/emergency-plans/${planId}`);
  };

  const handleDownloadPDF = async (planId: string) => {
    try {
      const plan = getEmergencyPlanById(planId);
      if (!plan) {
        toast({
          title: "Error",
          description: "Emergency plan not found",
          variant: "destructive",
        });
        return;
      }

      // Show loading toast
      toast({
        title: "Generating Emergency Plan",
        description: "Opening emergency plan in new window...",
      });

      const planData = {
        name: `${property.name} - ${plan.type.charAt(0).toUpperCase() + plan.type.slice(1)} Emergency Plan`,
        type: plan.type,
        steps: plan.steps
      };

      console.log('Initiating PDF download for:', planData.name);
      
      // Generate and open the PDF
      const result = generateEmergencyPlanPDF(planData);
      
      if (result && result.success) {
        toast({
          title: "Success",
          description: result.message,
        });
      } else {
        throw new Error(result?.message || 'Download failed');
      }
    } catch (error) {
      console.error('PDF download error:', error);
      toast({
        title: "Download Failed",
        description: "There was an error opening the emergency plan. Please try again.",
        variant: "destructive",
      });
    }
  };

  return {
    handleCreatePlan,
    handleCreateFirstPlan,
    handleViewPlan,
    handleDownloadPDF
  };
};
