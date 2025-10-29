import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { TenantProfile } from '@/types/tenant';
import PropertyHeroCard from '../components/home/PropertyHeroCard';
import EmergencyServicesButton from '../components/home/EmergencyServicesButton';
import QuickActionsGrid from '../components/home/QuickActionsGrid';
import SocialFeedCarousel from '../components/home/SocialFeedCarousel';
import OptionsGrid from '../components/home/OptionsGrid';
import RecentReportsCarousel from '../components/home/RecentReportsCarousel';
import { useToast } from '@/hooks/use-toast';

interface TenantHomeTabProps {
  tenantProfile: TenantProfile;
  onNavigate: (tab: string) => void;
}

const TenantHomeTab: React.FC<TenantHomeTabProps> = ({ tenantProfile, onNavigate }) => {
  const { toast } = useToast();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [startY, setStartY] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    const scrollElement = e.currentTarget;
    if (scrollElement.scrollTop === 0) {
      setStartY(e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const scrollElement = e.currentTarget;
    if (scrollElement.scrollTop === 0 && startY > 0) {
      const currentY = e.touches[0].clientY;
      const distance = currentY - startY;
      if (distance > 0) {
        setPullDistance(Math.min(distance, 120));
      }
    }
  };

  const handleTouchEnd = async () => {
    if (pullDistance > 80) {
      setIsRefreshing(true);
      
      // Simulate refresh
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Refreshed",
        description: "Your feed has been updated",
      });
      
      setIsRefreshing(false);
    }
    setPullDistance(0);
    setStartY(0);
  };

  return (
    <div 
      className="space-y-4 pb-4 relative"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull to Refresh Indicator */}
      {pullDistance > 0 && (
        <div 
          className="absolute top-0 left-0 right-0 flex justify-center transition-opacity duration-300"
          style={{ 
            transform: `translateY(${pullDistance - 60}px)`,
            opacity: pullDistance / 80
          }}
        >
          <div className="bg-primary/20 backdrop-blur-md rounded-full p-3 shadow-lg">
            <RefreshCw
              className={`h-6 w-6 text-primary ${isRefreshing ? 'animate-spin' : ''}`}
              style={{ transform: `rotate(${pullDistance * 3}deg)` }}
            />
          </div>
        </div>
      )}

      {/* Property Hero Card */}
      <div className="animate-slide-up" style={{ animationDelay: '0ms' }}>
        <PropertyHeroCard tenantProfile={tenantProfile} />
      </div>
      
      {/* Emergency Services Button */}
      <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
        <EmergencyServicesButton />
      </div>
      
      {/* Quick Actions Grid */}
      <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
        <QuickActionsGrid onNavigate={onNavigate} tenantProfileId={tenantProfile.id} />
      </div>
      
      {/* Social Feed Section */}
      <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
        <SocialFeedCarousel tenantProfile={tenantProfile} />
      </div>
      
      {/* Options Grid */}
      <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
        <OptionsGrid onNavigate={onNavigate} />
      </div>
      
      {/* Recent Reports */}
      <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
        <RecentReportsCarousel tenantProfile={tenantProfile} />
      </div>
    </div>
  );
};

export default TenantHomeTab;
