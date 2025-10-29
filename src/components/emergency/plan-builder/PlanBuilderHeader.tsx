
import React from 'react';
import { Button } from '@/components/ui/button';
import { Save, Download } from 'lucide-react';

interface PlanBuilderHeaderProps {
  onSavePlan: () => void;
  onGeneratePDF: () => void;
}

const PlanBuilderHeader: React.FC<PlanBuilderHeaderProps> = ({
  onSavePlan,
  onGeneratePDF
}) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Assisted Emergency Plan Builder</h1>
        <p className="text-blue-100">Create comprehensive emergency response plans</p>
      </div>
      <div className="flex gap-3">
        <Button onClick={onSavePlan} className="bg-green-600 hover:bg-green-700">
          <Save className="h-4 w-4 mr-2" />
          Save Plan
        </Button>
        <Button onClick={onGeneratePDF} variant="outline" className="bg-white/10 border-white/20 text-foreground hover:bg-white/20">
          <Download className="h-4 w-4 mr-2" />
          Generate PDF
        </Button>
      </div>
    </div>
  );
};

export default PlanBuilderHeader;
