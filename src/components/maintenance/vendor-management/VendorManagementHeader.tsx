
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const VendorManagementHeader: React.FC = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
      <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
        <Button 
          variant="outline" 
          size={isMobile ? "sm" : "default"}
          onClick={() => navigate('/maintenance')}
          className="bg-white/10 border-white/20 text-white hover:bg-white/20 flex-shrink-0"
        >
          <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" />
          {isMobile ? 'Back' : 'Back to Hub'}
        </Button>
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <Users className="h-6 w-6 sm:h-8 sm:w-8 flex-shrink-0 text-red-500" />
            <span className="truncate">Vendor Ecosystem</span>
          </h1>
          <p className="text-xs sm:text-sm text-white/80 mt-1">AI-powered vendor management and dispatch system</p>
        </div>
      </div>
    </div>
  );
};

export default VendorManagementHeader;
