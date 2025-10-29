export interface SocialFeedPost {
  id: string;
  type: 'achievement' | 'safety' | 'tip' | 'company';
  title: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  image?: string;
  tags?: string[];
  likes: number;
  comments: number;
  timestamp: string;
}

export const mockSocialFeedData: SocialFeedPost[] = [
  {
    id: '1',
    type: 'achievement',
    title: '🏆 Technician of the Month!',
    content: 'Congratulations to Mike Rodriguez for achieving 100% customer satisfaction this month! Your dedication to quality work and excellent communication with tenants has set the standard for our entire team.',
    author: {
      name: 'Sarah Johnson',
      role: 'Operations Manager',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1618160702438-9b02ab6515c9',
    tags: ['excellence', 'customer-service', 'recognition'],
    likes: 45,
    comments: 12,
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    type: 'safety',
    title: '⚠️ Important Safety Reminder',
    content: 'Please remember to always use proper PPE when working in mechanical rooms. We\'ve updated our safety protocols - check your email for the latest guidelines. Safety first, always!',
    author: {
      name: 'David Chen',
      role: 'Safety Director',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1581092795360-fd1ca04f0952',
    tags: ['safety', 'ppe', 'protocols'],
    likes: 28,
    comments: 8,
    timestamp: '4 hours ago'
  },
  {
    id: '3',
    type: 'tip',
    title: '💡 Pro Tip: HVAC Troubleshooting',
    content: 'Quick tip: Before replacing a capacitor, check the voltage with a multimeter. A reading 10% above or below the rated voltage usually indicates it needs replacement. This simple check can save you time and ensure accurate diagnostics.',
    author: {
      name: 'Lisa Martinez',
      role: 'Senior Technician',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1581091226825-a6a2a5aee158',
    tags: ['hvac', 'troubleshooting', 'tips'],
    likes: 67,
    comments: 15,
    timestamp: '6 hours ago'
  },
  {
    id: '4',
    type: 'company',
    title: '🎉 Company News: New Equipment Rollout',
    content: 'Exciting news! We\'re rolling out new diagnostic tablets to all field technicians next month. These will include AR troubleshooting guides, digital work orders, and real-time communication with dispatch. Training sessions start Monday!',
    author: {
      name: 'Robert Thompson',
      role: 'CEO',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1498050108023-c5249f4df085',
    tags: ['technology', 'equipment', 'training'],
    likes: 89,
    comments: 23,
    timestamp: '8 hours ago'
  },
  {
    id: '5',
    type: 'achievement',
    title: '🌟 Team Recognition',
    content: 'Shoutout to our emergency response team for their incredible work during last week\'s storm. You handled 47 emergency calls in 24 hours with professionalism and skill. Thank you for keeping our residents safe!',
    author: {
      name: 'Amanda Wilson',
      role: 'HR Director',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1469041797191-50ace28483c3',
    tags: ['teamwork', 'emergency', 'dedication'],
    likes: 72,
    comments: 19,
    timestamp: '12 hours ago'
  },
  {
    id: '6',
    type: 'tip',
    title: '🔧 Time-Saving Tool Tip',
    content: 'Use the new mobile app\'s photo feature to document before/after shots automatically. It tags the location and timestamp, making your reports more detailed and saving time on paperwork. Available in the latest app update!',
    author: {
      name: 'Kevin Park',
      role: 'Field Operations Supervisor',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1498936178812-4b2e558d2937',
    tags: ['efficiency', 'mobile-app', 'documentation'],
    likes: 34,
    comments: 7,
    timestamp: '1 day ago'
  }
];