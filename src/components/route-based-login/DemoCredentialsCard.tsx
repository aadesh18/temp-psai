import React from 'react';
import { AppConfig } from '@/types/route-based-login';

interface DemoCredentialsCardProps {
  config: AppConfig;
}

const DemoCredentialsCard: React.FC<DemoCredentialsCardProps> = ({ config }) => {
  return (
    <div className={`mt-6 p-4 ${config.cardBg} rounded-lg border-2 border-dashed border-gray-300`}>
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-700 mb-2">🧪 Alpha Testing</p>
        <p className="text-xs text-gray-600 mb-3">Use these demo credentials to explore the app:</p>
        <div className="inline-block px-3 py-2 bg-gray-800 rounded-md text-white font-mono text-sm">
          {config.demoEmail}<br />
          password
        </div>
        <p className="text-xs text-gray-500 mt-2">Copy and paste the credentials above</p>
      </div>
    </div>
  );
};

export default DemoCredentialsCard;