import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Coffee, UtensilsCrossed, Clock } from 'lucide-react';

interface MaintenanceBreakSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBreakType: (breakType: '15_minute' | '30_minute_lunch' | '60_minute_lunch') => void;
  companyConfig?: {
    break_15_minutes_enabled: boolean;
    lunch_30_minutes_enabled: boolean;
    lunch_60_minutes_enabled: boolean;
  };
}

const MaintenanceBreakSelectionModal: React.FC<MaintenanceBreakSelectionModalProps> = ({
  isOpen,
  onClose,
  onSelectBreakType,
  companyConfig
}) => {
  const breakOptions = [
    {
      type: '15_minute' as const,
      title: '15-Minute Break',
      description: 'Quick break for rest',
      duration: '15 min',
      icon: Coffee,
      color: 'from-blue-600 to-blue-700',
      enabled: companyConfig?.break_15_minutes_enabled ?? true
    },
    {
      type: '30_minute_lunch' as const,
      title: '30-Minute Lunch',
      description: 'Short lunch break',
      duration: '30 min',
      icon: UtensilsCrossed,
      color: 'from-green-600 to-green-700',
      enabled: companyConfig?.lunch_30_minutes_enabled ?? true
    },
    {
      type: '60_minute_lunch' as const,
      title: '1-Hour Lunch',
      description: 'Full lunch break',
      duration: '60 min',
      icon: UtensilsCrossed,
      color: 'from-orange-600 to-orange-700',
      enabled: companyConfig?.lunch_60_minutes_enabled ?? true
    }
  ];

  const handleBreakSelection = (breakType: '15_minute' | '30_minute_lunch' | '60_minute_lunch') => {
    onSelectBreakType(breakType);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black/95 backdrop-blur-sm border-white/20 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
            <Clock className="h-6 w-6" />
            Select Break Type
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3 mt-4">
          {breakOptions.map((option) => {
            if (!option.enabled) return null;
            
            const Icon = option.icon;
            
            return (
              <Card 
                key={option.type}
                className="bg-transparent border-white/20 hover:border-white/40 transition-all cursor-pointer"
                onClick={() => handleBreakSelection(option.type)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 bg-gradient-to-r ${option.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{option.title}</h3>
                      <p className="text-sm text-white/70">{option.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">{option.duration}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="flex justify-end gap-3 mt-6">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="text-white border-white/20 hover:bg-white/10"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MaintenanceBreakSelectionModal;