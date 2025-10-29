import React from 'react';
import { Button } from '@/components/ui/button';

interface QuickAccessButtonsProps {
  onNavigate: (path: string) => void;
}

const QuickAccessButtons: React.FC<QuickAccessButtonsProps> = ({ onNavigate }) => {
  return (
    <div className="mt-6 pt-4 border-t border-gray-200">
      <p className="text-xs text-muted-foreground text-center mb-3">Quick Access for Teams</p>
      <div className="flex flex-col gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full text-xs"
          onClick={() => onNavigate('/maintenance-auth')}
        >
          🔧 Maintenance Team Access
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full text-xs"
          onClick={() => onNavigate('/vendor-tech')}
        >
          🛠️ Vendor Tech Access
        </Button>
      </div>
    </div>
  );
};

export default QuickAccessButtons;