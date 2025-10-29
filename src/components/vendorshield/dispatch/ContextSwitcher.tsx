import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, Shield } from 'lucide-react';

interface ContextSwitcherProps {
  currentContext: 'propertyshield' | 'company';
  onContextChange: (context: 'propertyshield' | 'company') => void;
  propertyShieldCount: number;
  companyJobsCount: number;
}

const ContextSwitcher: React.FC<ContextSwitcherProps> = ({
  currentContext,
  onContextChange,
  propertyShieldCount,
  companyJobsCount
}) => {
  return (
    <div className="flex items-center gap-2 p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
      <Button
        variant={currentContext === 'propertyshield' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onContextChange('propertyshield')}
        className={`${
          currentContext === 'propertyshield' 
            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
            : 'text-white/80 hover:bg-white/10'
        }`}
      >
        <Shield className="h-4 w-4 mr-2" />
        PropertyShield Jobs
        <Badge 
          variant={currentContext === 'propertyshield' ? 'secondary' : 'outline'}
          className="ml-2 h-5 border-white/20"
        >
          {propertyShieldCount}
        </Badge>
      </Button>

      <Button
        variant={currentContext === 'company' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => onContextChange('company')}
        className={`${
          currentContext === 'company' 
            ? 'bg-red-600 hover:bg-red-700 text-white' 
            : 'text-white/80 hover:bg-white/10'
        }`}
      >
        <Building2 className="h-4 w-4 mr-2" />
        Company Jobs
        <Badge 
          variant={currentContext === 'company' ? 'secondary' : 'outline'}
          className="ml-2 h-5 border-white/20"
        >
          {companyJobsCount}
        </Badge>
      </Button>
    </div>
  );
};

export default ContextSwitcher;