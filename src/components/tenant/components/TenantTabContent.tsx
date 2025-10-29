import React from 'react';
import { TenantProfile, TabType } from '@/types/tenant';
import TenantHomeTab from '../tabs/TenantHomeTab';
import TenantRequestTab from '../tabs/TenantRequestTab';
import TenantCommunicationTab from '../tabs/TenantCommunicationTab';
import TenantTrackingTab from '../tabs/TenantTrackingTab';
import TenantAmenitiesTab from '../tabs/TenantAmenitiesTab';
import TenantProfileTab from '../tabs/TenantProfileTab';
import TenantAIAssistantTab from '../tabs/TenantAIAssistantTab';
import TenantDirectoryTab from '../tabs/TenantDirectoryTab';
import MessageCarousel from './MessageCarousel';

interface TenantTabContentProps {
  activeTab: TabType;
  tenantProfile: TenantProfile;
  isFeatureEnabled: (feature: string) => boolean;
  onProfileUpdate: () => void;
  onTabChange: (tab: TabType) => void;
}

const TenantTabContent: React.FC<TenantTabContentProps> = ({
  activeTab,
  tenantProfile,
  isFeatureEnabled,
  onProfileUpdate,
  onTabChange
}) => {
  // Show carousel on all tabs except home and profile
  const showCarousel = activeTab !== 'home' && activeTab !== 'profile' && activeTab !== 'settings';

  // Map new tabs to existing functionality
  const handleNavigate = (destination: string) => {
    const tabMap: Record<string, TabType> = {
      'requests': 'requests',
      'amenities': 'amenities',
      'messages': 'messages',
      'community': 'community',
      'directory': 'directory',
    };
    
    const targetTab = tabMap[destination];
    if (targetTab) {
      onTabChange(targetTab);
    }
  };

  return (
    <div>
      {showCarousel && (
        <MessageCarousel
          tenantProfileId={tenantProfile.id}
          propertyId={tenantProfile.property_id}
        />
      )}
      
      {activeTab === 'home' && <TenantHomeTab tenantProfile={tenantProfile} onNavigate={handleNavigate} />}
      {activeTab === 'messages' && <TenantCommunicationTab tenantProfile={tenantProfile} />}
      {activeTab === 'community' && <TenantCommunicationTab tenantProfile={tenantProfile} />}
      {activeTab === 'ai-assistant' && <TenantAIAssistantTab tenantProfile={tenantProfile} onNavigate={onTabChange} />}
      {activeTab === 'directory' && <TenantDirectoryTab tenantProfile={tenantProfile} />}
      {activeTab === 'settings' && <TenantProfileTab tenantProfile={tenantProfile} onProfileUpdate={onProfileUpdate} />}
      
      {/* Legacy tab support */}
      {activeTab === 'requests' && <TenantRequestTab tenantProfile={tenantProfile} />}
      {activeTab === 'communication' && <TenantCommunicationTab tenantProfile={tenantProfile} />}
      {activeTab === 'tracking' && <TenantTrackingTab tenantProfile={tenantProfile} />}
      {activeTab === 'amenities' && (
        isFeatureEnabled('amenity_booking') ? 
          <TenantAmenitiesTab tenantProfile={tenantProfile} /> : 
          <div className="p-4 text-center text-white/60">
            Amenity booking is not available for your property.
          </div>
      )}
      {activeTab === 'profile' && <TenantProfileTab tenantProfile={tenantProfile} onProfileUpdate={onProfileUpdate} />}
    </div>
  );
};

export default TenantTabContent;