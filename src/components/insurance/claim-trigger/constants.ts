
import { 
  FileText,
  Mail,
  Phone,
  Calculator,
  Shield
} from 'lucide-react';

export const incidentTypes = [
  { value: 'fire', label: 'Fire', icon: '🔥' },
  { value: 'water', label: 'Water Damage', icon: '💧' },
  { value: 'storm', label: 'Storm Damage', icon: '⛈️' },
  { value: 'theft', label: 'Theft/Vandalism', icon: '🚨' },
  { value: 'electrical', label: 'Electrical', icon: '⚡' },
  { value: 'structural', label: 'Structural', icon: '🏗️' },
  { value: 'other', label: 'Other', icon: '📋' }
];

export const severityLevels = [
  { value: 'minor', label: 'Minor', color: 'bg-green-100 text-green-800' },
  { value: 'moderate', label: 'Moderate', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'major', label: 'Major', color: 'bg-orange-100 text-orange-800' },
  { value: 'catastrophic', label: 'Catastrophic', color: 'bg-red-100 text-red-800' }
];

export const getAutomatedActions = (isTriggered: boolean) => [
  {
    action: 'Generate carrier-specific report',
    status: isTriggered ? 'completed' : 'pending',
    time: '30 seconds',
    icon: FileText
  },
  {
    action: 'Notify adjuster and broker',
    status: isTriggered ? 'completed' : 'pending',
    time: '45 seconds',
    icon: Mail
  },
  {
    action: 'Alert preferred vendors',
    status: isTriggered ? 'completed' : 'pending',
    time: '60 seconds',
    icon: Phone
  },
  {
    action: 'Generate repair estimates',
    status: isTriggered ? 'in-progress' : 'pending',
    time: '2-3 minutes',
    icon: Calculator
  },
  {
    action: 'Compile documentation package',
    status: isTriggered ? 'in-progress' : 'pending',
    time: '3-5 minutes',
    icon: Shield
  }
];
