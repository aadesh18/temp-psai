import React from 'react';

interface DashboardWelcomeSectionProps {
  userName: string | undefined;
  isHighLevel: boolean;
}

export const DashboardWelcomeSection: React.FC<DashboardWelcomeSectionProps> = ({
  userName,
  isHighLevel
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
      <h2 className="text-xl font-bold text-white mb-2">
        Welcome back, {userName?.split(' ')[0] || 'Team Member'}!
      </h2>
      <p className="text-white/80 text-sm">
        {isHighLevel ? 'Monitor your team and manage operations' : 'Here are your assigned tasks for today'}
      </p>
    </div>
  );
};
