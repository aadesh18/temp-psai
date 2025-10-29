import React from 'react';
import { Shield } from 'lucide-react';

const AuthHeader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center mb-6">
      <div className="flex items-center justify-center bg-shield-red w-12 h-12 rounded-full mb-2">
        <Shield className="h-6 w-6 text-white" />
      </div>
      <h1 className="text-2xl font-bold">PropertyShield AI</h1>
      <p className="text-sm text-muted-foreground text-center">
        Unified Risk & Operations Platform for the Future of Property Care
      </p>
    </div>
  );
};

export default AuthHeader;