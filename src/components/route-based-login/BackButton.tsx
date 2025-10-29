import React from 'react';
import { Button } from '@/components/ui/button';

interface BackButtonProps {
  onBack: () => void;
}

const BackButton: React.FC<BackButtonProps> = ({ onBack }) => {
  return (
    <div className="flex justify-start mb-4">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="text-xs hover:bg-gray-100 -ml-2"
      >
        ← Back to Main Login
      </Button>
    </div>
  );
};

export default BackButton;