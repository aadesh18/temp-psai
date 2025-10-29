
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VirtualNameTagHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button 
          variant="outline" 
          onClick={() => navigate('/maintenance/tenant-portal')}
          className="bg-white/10 border-white/20 text-white hover:bg-white/20"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Portal
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Smartphone className="h-8 w-8" />
            Virtual Name Tag System
          </h1>
          <p className="text-white/80">Advanced technician-tenant security handshake</p>
        </div>
      </div>
    </div>
  );
};

export default VirtualNameTagHeader;
