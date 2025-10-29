
import React from 'react';
import EmergencyPlanBuilder from '@/components/emergency/EmergencyPlanBuilder';

const EmergencyPlanBuilderPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 text-white p-4">
      <EmergencyPlanBuilder />
    </div>
  );
};

export default EmergencyPlanBuilderPage;
