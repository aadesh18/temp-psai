
import { 
  Brain, 
  Users, 
  BarChart3,
  Zap,
  Target,
  TrendingUp,
  AlertTriangle,
  Settings,
  Bell,
  Plug,
  Cpu,
  Sparkles,
  Database
} from 'lucide-react';

export interface TabConfig {
  id: string;
  label: string;
  shortLabel: string;
  icon: any;
  description: string;
}

export const tabConfigs: TabConfig[] = [
  {
    id: 'executive',
    label: 'Executive',
    shortLabel: 'Executive',
    icon: BarChart3,
    description: 'Performance metrics and overview'
  },
  {
    id: 'ai-command',
    label: 'AI Command',
    shortLabel: 'AI Command',
    icon: Brain,
    description: 'Intelligent insights and recommendations'
  },
  {
    id: 'ai-decisions',
    label: 'AI Decisions',
    shortLabel: 'AI Decisions',
    icon: Target,
    description: 'Smart decision support system'
  },
  {
    id: 'predictive',
    label: 'Predictive',
    shortLabel: 'Predictive',
    icon: TrendingUp,
    description: 'Equipment failure prediction'
  },
  {
    id: 'prioritization',
    label: 'Priority AI',
    shortLabel: 'Priority AI',
    icon: AlertTriangle,
    description: 'Intelligent task management'
  },
  {
    id: 'ml-optimization',
    label: 'ML Optimize',
    shortLabel: 'ML Optimize',
    icon: Cpu,
    description: 'Machine learning models'
  },
  {
    id: 'ai-features',
    label: 'AI Features',
    shortLabel: 'AI Features',
    icon: Sparkles,
    description: 'Cutting-edge AI capabilities'
  },
  {
    id: 'model-training',
    label: 'Training',
    shortLabel: 'Training',
    icon: Database,
    description: 'AI model training center'
  },
  {
    id: 'automation',
    label: 'Automation',
    shortLabel: 'Automation',
    icon: Settings,
    description: 'Automated workflows and rules'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    shortLabel: 'Notifications',
    icon: Bell,
    description: 'Intelligent alert system'
  },
  {
    id: 'integrations',
    label: 'Integrations',
    shortLabel: 'Integrations',
    icon: Plug,
    description: 'Third-party connections'
  },
  {
    id: 'team-ops',
    label: 'Team Ops',
    shortLabel: 'Team Ops',
    icon: Users,
    description: 'Team management and tracking'
  },
  {
    id: 'vendor-network',
    label: 'Vendor Network',
    shortLabel: 'Vendor Network',
    icon: Zap,
    description: 'Vendor ecosystem management'
  },
  {
    id: 'vendor-dispatch',
    label: 'VendorShield Pro',
    shortLabel: 'VendorShield',
    icon: Target,
    description: 'Revolutionary vendor dispatch system'
  }
];
