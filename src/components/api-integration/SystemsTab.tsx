import React from 'react';
import { ExternalSystem } from '@/types/api-integration';
import ExternalSystemCard from './ExternalSystemCard';

interface SystemsTabProps {
  systems: ExternalSystem[];
}

const SystemsTab: React.FC<SystemsTabProps> = ({ systems }) => {
  return (
    <div className="space-y-4">
      {systems.map(system => (
        <ExternalSystemCard key={system.id} system={system} />
      ))}
    </div>
  );
};

export default SystemsTab;