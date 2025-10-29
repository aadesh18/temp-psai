import React from 'react';
import { Newspaper, Info, Gift, Calendar, Package, PartyPopper, Wrench, ShoppingBag } from 'lucide-react';

interface OptionsGridProps {
  onNavigate: (tab: string) => void;
}

const OptionsGrid: React.FC<OptionsGridProps> = ({ onNavigate }) => {
  const options = [
    { icon: Newspaper, label: 'News Feed', onClick: () => {} },
    { icon: Info, label: 'Info Desk', onClick: () => {} },
    { icon: Gift, label: 'Rewards', onClick: () => {} },
    { icon: Calendar, label: 'My Bookings', onClick: () => onNavigate('amenities') },
    { icon: Package, label: 'Packages', onClick: () => {} },
    { icon: PartyPopper, label: 'Events', onClick: () => {} },
    { icon: Wrench, label: 'Request Services', onClick: () => onNavigate('requests') },
    { icon: ShoppingBag, label: 'Marketplace', onClick: () => {} },
  ];
  
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-white">Options</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {options.map((option, index) => {
          const Icon = option.icon;
          return (
            <button
              key={index}
              onClick={option.onClick}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 border border-white/20 group relative overflow-hidden"
            >
              {/* Ripple effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex flex-col items-center gap-2.5 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" />
                </div>
                <span className="text-white font-semibold text-sm text-center transition-transform duration-300 group-hover:translate-y-0.5">
                  {option.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OptionsGrid;
