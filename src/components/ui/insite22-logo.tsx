
import React from 'react';

interface InSITE22LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const InSITE22Logo: React.FC<InSITE22LogoProps> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl'
  };

  return (
    <div className={`inline-flex items-center ${className}`}>
      <div className="relative">
        <span className={`font-black text-white ${sizeClasses[size]}`}>
          inSITE22
        </span>
        <sup className="text-xs text-white ml-0.5 font-black">™</sup>
      </div>
    </div>
  );
};

export default InSITE22Logo;
