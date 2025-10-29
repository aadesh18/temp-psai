import React from 'react';
import { useAuth } from '@/context/AuthContext';

interface NavigationFooterProps {
  collapsed: boolean;
}

const NavigationFooter: React.FC<NavigationFooterProps> = ({ collapsed }) => {
  const { user } = useAuth();

  if (collapsed) return null;

  return (
    <div className="p-4 border-t border-gray-700">
      <div className="text-xs text-gray-400">
        <p>Settings v1.0</p>
        <p className="mt-1">Role: <span className="text-blue-400 capitalize">{user?.role}</span></p>
      </div>
    </div>
  );
};

export default NavigationFooter;