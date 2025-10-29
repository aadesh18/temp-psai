export interface MaintenanceSocialFeedPost {
  id: string;
  type: 'announcement' | 'recognition' | 'safety' | 'tip' | 'company' | 'training';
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

export const maintenanceSocialFeedData: MaintenanceSocialFeedPost[] = [
  {
    id: '1',
    type: 'recognition',
    title: '🏆 Outstanding Maintenance Team Performance!',
    content: 'Congratulations to our maintenance team for achieving 98% resident satisfaction this quarter! Your quick response times and quality workmanship have made a real difference in our residents\' lives.',
    author: {
      name: 'Michael Anderson',
      role: 'Property Director',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1568605114967-8130f3a36994',
    tags: ['excellence', 'satisfaction', 'teamwork'],
    likes: 52,
    comments: 18,
    timestamp: '3 hours ago'
  },
  {
    id: '2',
    type: 'safety',
    title: '⚠️ New Safety Equipment Available',
    content: 'We\'ve restocked all maintenance closets with updated safety equipment including new hard hats, safety glasses, and first aid kits. Please check expiration dates on existing equipment and replace as needed.',
    author: {
      name: 'Jennifer Martinez',
      role: 'Safety Manager',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1581092795360-fd1ca04f0952',
    tags: ['safety', 'equipment', 'compliance'],
    likes: 31,
    comments: 9,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    type: 'announcement',
    title: '📢 Holiday Schedule & Emergency Coverage',
    content: 'Holiday maintenance schedule is now posted. Emergency coverage will be available 24/7. Please review your assigned shifts and contact your supervisor with any conflicts by Friday.',
    author: {
      name: 'Sarah Thompson',
      role: 'Operations Manager',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e0?w=150&h=150&fit=crop&crop=face'
    },
    tags: ['schedule', 'holidays', 'coverage'],
    likes: 24,
    comments: 12,
    timestamp: '8 hours ago'
  },
  {
    id: '4',
    type: 'tip',
    title: '💡 Preventive Maintenance Best Practice',
    content: 'Remember to document all preventive maintenance activities in the system. This helps us track equipment lifecycles and predict replacement needs. Your detailed notes save the company money and prevent emergency breakdowns!',
    author: {
      name: 'David Rodriguez',
      role: 'Maintenance Supervisor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1621905251189-08b45d6a269e',
    tags: ['preventive', 'documentation', 'efficiency'],
    likes: 43,
    comments: 15,
    timestamp: '12 hours ago'
  },
  {
    id: '5',
    type: 'company',
    title: '🎉 New Maintenance Management System Launch',
    content: 'Exciting news! Our new PropertyShield maintenance management system goes live next Monday. Features include real-time work orders, mobile photo documentation, and AI-powered scheduling. Training sessions this week!',
    author: {
      name: 'Rebecca Williams',
      role: 'Chief Operating Officer',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1498050108023-c5249f4df085',
    tags: ['technology', 'system', 'training'],
    likes: 67,
    comments: 28,
    timestamp: '1 day ago'
  },
  {
    id: '6',
    type: 'training',
    title: '📚 HVAC Certification Program Update',
    content: 'Great news! We\'re partnering with TechSkills Institute to offer free HVAC certification courses. Classes start next month with flexible scheduling. This is a great opportunity for career advancement!',
    author: {
      name: 'Lisa Chen',
      role: 'HR Director',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1581091226825-a6a2a5aee158',
    tags: ['training', 'certification', 'career'],
    likes: 89,
    comments: 32,
    timestamp: '1 day ago'
  },
  {
    id: '7',
    type: 'recognition',
    title: '⭐ Employee of the Quarter',
    content: 'Congratulations to Maria Gonzalez for being selected as Maintenance Employee of the Quarter! Her proactive approach to equipment maintenance and excellent tenant relations make her a valued team member.',
    author: {
      name: 'James Patterson',
      role: 'Regional Manager',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1618160702438-9b02ab6515c9',
    tags: ['recognition', 'excellence', 'quarter'],
    likes: 76,
    comments: 21,
    timestamp: '2 days ago'
  },
  {
    id: '8',
    type: 'announcement',
    title: '🔧 New Tool Inventory System',
    content: 'We\'ve implemented a new digital tool checkout system. All power tools and specialized equipment now have QR codes for easy tracking. This will help reduce lost tools and ensure availability when you need them.',
    author: {
      name: 'Robert Kim',
      role: 'Facilities Manager',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face'
    },
    image: 'photo-1504307651254-35680f356dfd',
    tags: ['tools', 'inventory', 'efficiency'],
    likes: 38,
    comments: 14,
    timestamp: '3 days ago'
  }
];