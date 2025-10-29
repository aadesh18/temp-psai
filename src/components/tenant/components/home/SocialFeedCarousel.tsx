import React, { useState } from 'react';
import { ChevronDown, Heart, MessageCircle, Bookmark, Building2, Bell, CalendarDays, Wrench, Shield, Dumbbell, Award, MapPin } from 'lucide-react';
import { TenantProfile } from '@/types/tenant';
import { useTenantMessages } from '@/hooks/useTenantMessages';
import { formatDistanceToNow } from 'date-fns';
import beverlyTowersBuilding from '@/assets/social/beverly-towers-building.jpg';
import maintenanceTech from '@/assets/social/maintenance-tech.jpg';
import rooftopYoga from '@/assets/social/rooftop-yoga.jpg';
import packageLobby from '@/assets/social/package-lobby.jpg';
import gymEquipment from '@/assets/social/gym-equipment.jpg';
import techSpotlight from '@/assets/social/tech-spotlight.jpg';
import coffeeShop from '@/assets/social/coffee-shop.jpg';
import pool from '@/assets/social/pool.jpg';

const sampleImages = [
  beverlyTowersBuilding,
  maintenanceTech,
  rooftopYoga,
  packageLobby,
  gymEquipment,
  techSpotlight,
  coffeeShop,
  pool,
];

interface Post {
  id: string;
  avatar: React.ComponentType<any>;
  author: string;
  title: string;
  preview: string;
  likes: number;
  comments: number;
  timestamp: string;
  image?: string;
}

interface SocialFeedCarouselProps {
  tenantProfile: TenantProfile;
}

const SocialFeedCarousel: React.FC<SocialFeedCarouselProps> = ({ tenantProfile }) => {
  const [expanded, setExpanded] = useState(true);
  const { messages, loading } = useTenantMessages(tenantProfile.id, tenantProfile.property_id);
  
  // Transform messages into feed posts
  const posts: Post[] = messages.slice(0, 5).map((message, index) => ({
    id: message.id,
    avatar: message.message_type === 'announcement' ? Bell : message.sender_role === 'admin' ? Building2 : CalendarDays,
    author: message.sender_role === 'admin' ? 'Property Management' : 
            message.sender_role === 'manager' ? 'Community Board' : 'Resident',
    title: message.content.split('\n')[0].slice(0, 50) || 'Update',
    preview: message.content.slice(0, 120),
    likes: Math.floor(Math.random() * 50) + 5,
    comments: Math.floor(Math.random() * 15) + 1,
    timestamp: message.created_at,
    image: sampleImages[index % sampleImages.length],
  }));

  // Fallback posts if no messages
  const fallbackPosts: Post[] = [
    {
      id: '1',
      avatar: Building2,
      author: 'Property Management',
      title: 'Welcome to Beverly Towers',
      preview: 'Welcome home! We\'re thrilled to have you at Beverly Towers. Check out our amenities and community events below.',
      likes: 42,
      comments: 8,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      image: beverlyTowersBuilding,
    },
    {
      id: '2',
      avatar: Wrench,
      author: 'Maintenance Team',
      title: 'Kitchen Sink Repair - Unit 12A',
      preview: 'Mike Johnson from ABC Plumbing is en route to Unit 12A for the kitchen sink leak repair. ETA: 12 minutes.',
      likes: 28,
      comments: 5,
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
      image: maintenanceTech,
    },
    {
      id: '3',
      avatar: CalendarDays,
      author: 'Community Board',
      title: 'Rooftop Yoga This Saturday',
      preview: 'Join us for sunrise yoga on the rooftop terrace this Saturday at 8 AM. Free for all residents! Bring your mat.',
      likes: 67,
      comments: 14,
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
      image: rooftopYoga,
    },
    {
      id: '4',
      avatar: Shield,
      author: 'Property Management',
      title: 'Package Delivery Reminder',
      preview: 'Packages are delivered to the main lobby. Please collect within 48 hours. Show ID to the front desk for retrieval.',
      likes: 34,
      comments: 6,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      image: packageLobby,
    },
    {
      id: '5',
      avatar: Dumbbell,
      author: 'Amenities Team',
      title: 'New Gym Equipment Installed',
      preview: 'Check out our brand new Peloton bikes and rowing machines! Fitness center hours: 6 AM - 10 PM daily.',
      likes: 89,
      comments: 19,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      image: gymEquipment,
    },
    {
      id: '6',
      avatar: Award,
      author: 'Community Board',
      title: 'Technician Spotlight: Mike Johnson',
      preview: 'Celebrating Mike Johnson for 5 years of exceptional service! His dedication keeps Beverly Towers running smoothly.',
      likes: 103,
      comments: 21,
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      image: techSpotlight,
    },
    {
      id: '7',
      avatar: MapPin,
      author: 'Community Board',
      title: 'Local Favorite: The Daily Grind',
      preview: 'Just 2 blocks away! Amazing coffee and pastries. Residents get 10% off with your Beverly Towers key card.',
      likes: 56,
      comments: 12,
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
      image: coffeeShop,
    },
    {
      id: '8',
      avatar: Bell,
      author: 'Property Management',
      title: 'Pool Opens Next Week',
      preview: 'Summer is here! The pool will open May 15th with extended hours: 8 AM - 8 PM daily. Cabana reservations now open.',
      likes: 124,
      comments: 27,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      image: pool,
    },
  ];

  const displayPosts = posts.length > 0 ? posts : fallbackPosts;
  
  return (
    <div className="space-y-3">
      {/* Section Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full text-left group"
      >
        <h3 className="text-lg font-bold text-white">Social Feed</h3>
        <ChevronDown
          className={`h-5 w-5 text-white/70 transition-transform duration-300 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>
      
      {/* Carousel */}
      {expanded && (
        <>
          {loading ? (
            <div className="flex gap-3 animate-pulse">
              <div className="w-80 h-40 bg-white/10 rounded-2xl" />
              <div className="w-80 h-40 bg-white/10 rounded-2xl" />
            </div>
          ) : (
            <div className="overflow-x-auto -mx-4 px-4 pb-2 snap-x snap-mandatory hide-scrollbar scroll-smooth">
              <div className="flex gap-3 w-max">
                {displayPosts.map((post) => {
                  const Icon = post.avatar;
                  const timeAgo = formatDistanceToNow(new Date(post.timestamp), { addSuffix: true });
                  
                  return (
                    <div
                      key={post.id}
                      className="w-80 bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white/20 snap-center transform transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {/* Post Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-cyan-500/30 flex items-center justify-center transform transition-transform duration-300 hover:scale-110">
                          <Icon className="h-5 w-5 text-cyan-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-semibold text-sm">{post.author}</p>
                          <p className="text-white/50 text-xs">{timeAgo}</p>
                        </div>
                      </div>
                      
                      {/* Post Content */}
                      <h4 className="text-white font-semibold mb-2 line-clamp-1">{post.title}</h4>
                      <p className="text-white/80 text-sm line-clamp-2 mb-3">{post.preview}</p>
                      
                      {/* Post Image */}
                      {post.image && (
                        <div className="rounded-lg overflow-hidden mb-3">
                          <img 
                            src={post.image}
                            alt={post.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      
                      {/* Engagement */}
                      <div className="flex items-center gap-4 text-white/60 text-sm">
                        <button className="flex items-center gap-1.5 hover:text-red-400 transition-all duration-300 transform hover:scale-110 active:scale-95">
                          <Heart className="h-4 w-4" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-1.5 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 active:scale-95">
                          <MessageCircle className="h-4 w-4" />
                          <span>{post.comments}</span>
                        </button>
                        <button className="ml-auto hover:text-amber-400 transition-all duration-300 transform hover:scale-110 active:scale-95">
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Pagination Dots */}
              {displayPosts.length > 1 && (
                <div className="flex justify-center gap-2 mt-3">
                  {displayPosts.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === 0 ? 'w-6 bg-cyan-400' : 'w-2 bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SocialFeedCarousel;
