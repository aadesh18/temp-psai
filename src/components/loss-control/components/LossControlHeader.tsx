
import React from 'react';
import { Shield, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const LossControlHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
          <Shield className="h-10 w-10 text-red-400" />
          Shield Certified™ Platform
        </h1>
        <p className="text-gray-300 text-lg">Revolutionary Loss Control & Compliance Certification</p>
      </div>
      <div className="flex items-center gap-2">
        <Badge className="bg-green-600 text-white border-green-500 font-medium">
          Insurance Approved
        </Badge>
        <Button className="bg-red-600 hover:bg-red-700 text-white shadow-3d-red hover:shadow-3d-red-hover">
          <Award className="h-4 w-4 mr-2" />
          Get Certified
        </Button>
      </div>
    </div>
  );
};

export default LossControlHeader;
