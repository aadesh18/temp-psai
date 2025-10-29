import React, { useState, useMemo } from 'react';
import { TenantProfile } from '@/types/tenant';
import { directoryContacts, DirectoryContact } from '@/data/directory-contacts';
import DirectorySearchBar from '../components/directory/DirectorySearchBar';
import DirectoryCategoryTabs from '../components/directory/DirectoryCategoryTabs';
import DirectoryContactCard from '../components/directory/DirectoryContactCard';
import EmergencyContactsBanner from '../components/directory/EmergencyContactsBanner';
import { useToast } from '@/hooks/use-toast';

type Category = DirectoryContact['category'] | 'all';

interface TenantDirectoryTabProps {
  tenantProfile: TenantProfile;
}

const TenantDirectoryTab: React.FC<TenantDirectoryTabProps> = ({ tenantProfile }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const { toast } = useToast();

  const emergencyContacts = useMemo(
    () => directoryContacts.filter((c) => c.isEmergency),
    []
  );

  const filteredContacts = useMemo(() => {
    return directoryContacts
      .filter((contact) => {
        // Filter by category
        if (activeCategory !== 'all' && contact.category !== activeCategory) {
          return false;
        }

        // Filter by search query
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          return (
            contact.name.toLowerCase().includes(query) ||
            contact.role.toLowerCase().includes(query) ||
            contact.category.toLowerCase().includes(query) ||
            contact.phone?.includes(query) ||
            contact.email?.toLowerCase().includes(query)
          );
        }

        return true;
      })
      .filter((contact) => !contact.isEmergency); // Exclude emergency contacts from main list
  }, [searchQuery, activeCategory]);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
    toast({
      title: 'Calling...',
      description: `Dialing ${phone}`,
    });
  };

  const handleEmail = (email: string) => {
    window.location.href = `mailto:${email}?subject=Message from Unit ${tenantProfile.unit_number}`;
    toast({
      title: 'Opening email...',
      description: `Composing email to ${email}`,
    });
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-1">Directory</h2>
        <p className="text-muted-foreground">Property contacts & services</p>
      </div>

      {/* Search */}
      <DirectorySearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* Category Tabs */}
      <DirectoryCategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      {/* Emergency Contacts Banner */}
      {(activeCategory === 'all' || activeCategory === 'emergency') && !searchQuery && (
        <EmergencyContactsBanner emergencyContacts={emergencyContacts} onCall={handleCall} />
      )}

      {/* Favorites Section */}
      {favorites.length > 0 && activeCategory === 'all' && !searchQuery && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <span>⭐</span> Favorites
          </h3>
          {directoryContacts
            .filter((c) => favorites.includes(c.id))
            .map((contact) => (
              <DirectoryContactCard
                key={contact.id}
                contact={contact}
                onCall={handleCall}
                onEmail={handleEmail}
                isFavorite={true}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
        </div>
      )}

      {/* Contacts List */}
      <div className="space-y-3">
        {activeCategory !== 'all' && activeCategory !== 'emergency' && (
          <h3 className="font-semibold text-foreground capitalize">
            {activeCategory === 'property' && '🏢 Property Team'}
            {activeCategory === 'amenity' && '🏋️ Amenities'}
            {activeCategory === 'service' && '🏪 Local Services'}
            {activeCategory === 'vendor' && '🔧 Vendors'}
          </h3>
        )}

        {filteredContacts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No contacts found</p>
          </div>
        ) : (
          filteredContacts.map((contact) => (
            <DirectoryContactCard
              key={contact.id}
              contact={contact}
              onCall={handleCall}
              onEmail={handleEmail}
              isFavorite={favorites.includes(contact.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TenantDirectoryTab;
