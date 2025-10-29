import React from 'react';

interface VendorAppBackgroundProps {
  children: React.ReactNode;
}

const VendorAppBackground: React.FC<VendorAppBackgroundProps> = ({ children }) => {
  return (
    <div className="min-h-screen pb-20 relative">
      {/* PropertyShield translucent red gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-black/60 to-red-900/30"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 via-transparent to-red-600/10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default VendorAppBackground;