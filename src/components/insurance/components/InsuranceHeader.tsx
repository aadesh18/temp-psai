
import React from 'react';
import { Shield } from 'lucide-react';

const InsuranceHeader: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
          <Shield className="h-10 w-10 text-red-400" />
          Insurance Optimization Platform
        </h1>
        <p className="text-gray-300 text-lg">
          Revolutionary AI-powered insurance claim optimization and preparedness system
        </p>
      </div>
    </div>
  );
};

export default InsuranceHeader;
