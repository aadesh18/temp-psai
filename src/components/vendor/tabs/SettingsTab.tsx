import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  User,
  Bell,
  Clock,
  Shield,
  HelpCircle,
  LogOut,
  Settings,
  FileText,
  Moon,
  Volume2,
  Smartphone,
  ChevronRight
} from 'lucide-react';

interface SettingsTabProps {
  todayHours: number;
  currentStatus: string;
}

const SettingsTab: React.FC<SettingsTabProps> = ({ todayHours, currentStatus }) => {
  const navigate = useNavigate();
  
  // Get user from localStorage for standalone auth
  const user = JSON.parse(localStorage.getItem('vendorTechUser') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('vendorTechUser');
    window.location.href = '/vendor-tech';
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <h2 className="text-xl font-bold text-white">Settings</h2>

      {/* Profile Card */}
      <Card className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-red-600 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-white">{user?.name}</h3>
              <p className="text-sm text-white/70">Field Technician</p>
              <Badge className={`mt-1 ${currentStatus === 'working' ? 'bg-green-600' : 'bg-gray-600'} text-white`}>
                {currentStatus.replace('_', ' ')}
              </Badge>
            </div>
            <ChevronRight className="h-5 w-5 text-white/70" />
          </div>
        </CardContent>
      </Card>

      {/* Time Summary */}
      <Card className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-white">
            <Clock className="h-5 w-5" />
            Time Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-white/70">Today's Hours</span>
            <span className="font-semibold text-white">{todayHours.toFixed(1)}h</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-white/70">This Week</span>
            <span className="font-semibold text-white">32.5h</span>
          </div>
          <Button variant="outline" className="w-full text-black border-white bg-white hover:bg-gray-100">
            <FileText className="h-4 w-4 mr-2" />
            View Detailed Timesheet
          </Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-white">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Job Alerts</p>
              <p className="text-sm text-white/70">New job assignments</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Emergency Notifications</p>
              <p className="text-sm text-white/70">Urgent alerts and calls</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Sound Notifications</p>
              <p className="text-sm text-white/70">Audio alerts</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* App Settings */}
      <Card className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-white">
            <Settings className="h-5 w-5" />
            App Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Dark Mode</p>
              <p className="text-sm text-white/70">App appearance</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Auto GPS Tracking</p>
              <p className="text-sm text-white/70">Track location during jobs</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Offline Mode</p>
              <p className="text-sm text-white/70">Work without internet</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="space-y-3">
        <Button variant="outline" className="w-full justify-start text-black border-white bg-white hover:bg-gray-100">
          <HelpCircle className="h-4 w-4 mr-3" />
          Help & Support
        </Button>
        
        <Button variant="outline" className="w-full justify-start text-black border-white bg-white hover:bg-gray-100">
          <Shield className="h-4 w-4 mr-3" />
          Privacy & Security
        </Button>
        
        <Button variant="outline" className="w-full justify-start text-black border-white bg-white hover:bg-gray-100">
          <Smartphone className="h-4 w-4 mr-3" />
          App Version 1.0
        </Button>
      </div>

      {/* Logout */}
      <Button 
        onClick={handleLogout}
        className="w-full bg-red-600 hover:bg-red-700 text-white"
      >
        <LogOut className="h-4 w-4 mr-2" />
        Sign Out
      </Button>
    </div>
  );
};

export default SettingsTab;