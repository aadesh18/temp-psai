import React from 'react';
import { Building2, MapPin, Wrench } from 'lucide-react';
import { TenantProfile } from '@/types/tenant';
import { Button } from '@/components/ui/button';

interface PropertyHeroCardProps {
  tenantProfile: TenantProfile;
}

const PropertyHeroCard: React.FC<PropertyHeroCardProps> = ({ tenantProfile }) => {
  const propertyName = tenantProfile.property?.name || 'Beverly Towers';
  const propertyAddress = tenantProfile.property?.address || '123 Main Street, City, State';
  
  return (
    <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/50 to-primary/70 transition-transform duration-700 group-hover:scale-105">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800')] bg-cover bg-center mix-blend-overlay opacity-40 transition-opacity duration-500 group-hover:opacity-60" />
      </div>
      
      {/* Content Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-all duration-500 group-hover:from-black/70" />
      
      {/* Property Info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-white/20 backdrop-blur-sm rounded-xl transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
            <Building2 className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white drop-shadow-lg mb-1 transition-transform duration-300 group-hover:translate-x-1">
              {propertyName}
            </h2>
            <div className="flex items-center gap-1.5 text-white/90 text-sm transition-all duration-300 group-hover:text-white">
              <MapPin className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <p className="drop-shadow">{propertyAddress}</p>
            </div>
            <div className="mt-2 inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium transition-all duration-300 group-hover:bg-white/30 group-hover:scale-105">
              Unit {tenantProfile.unit_number}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyHeroCard;
