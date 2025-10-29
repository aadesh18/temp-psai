import React from 'react';

const DemoCredentials: React.FC = () => {
  return (
    <div className="text-center text-xs text-muted-foreground mt-4 p-3 bg-gray-50 rounded-md">
      <p className="font-semibold mb-2">Demo Credentials:</p>
      <div className="space-y-1">
        <p><span className="font-medium">Admin:</span> admin@propertyshield.ai / password</p>
        <p><span className="font-medium">Manager:</span> manager@propertyshield.ai / password</p>
        <p><span className="font-medium">Tenant:</span> tenant@propertyshield.ai / password</p>
      </div>
    </div>
  );
};

export default DemoCredentials;