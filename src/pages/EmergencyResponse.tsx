
import React from 'react';
import EmergencyResponseDashboard from '@/components/emergency/EmergencyResponseDashboard';

const EmergencyResponse: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground p-4">
      <EmergencyResponseDashboard />
    </div>
  );
};

export default EmergencyResponse;
