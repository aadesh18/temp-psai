import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { 
  Settings, 
  Bell, 
  Shield, 
  User as UserIcon, 
  Smartphone,
  LogOut,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface MaintenanceSettingsTabProps {
  user: User | null;
}

const MaintenanceSettingsTab: React.FC<MaintenanceSettingsTabProps> = ({ user }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = React.useState({
    jobAssignments: true,
    emergencyAlerts: true,
    teamUpdates: true,
    approvals: true,
    systemUpdates: false
  });

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-white">Settings</h2>
        <p className="text-white/80 text-sm">
          Manage your account and app preferences
        </p>
      </div>

      {/* Profile Section */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <UserIcon className="h-5 w-5 mr-2" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-white/80">Name</label>
              <p className="text-white font-medium">{user?.name || 'Not set'}</p>
            </div>
            <div>
              <label className="text-sm text-white/80">Email</label>
              <p className="text-white font-medium">{user?.email || 'Not set'}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-white/80">Role</label>
              <p className="text-white font-medium capitalize">
                {user?.role?.replace('maintenance_', '') || 'Not set'}
              </p>
            </div>
            <div>
              <label className="text-sm text-white/80">Phone</label>
              <p className="text-white font-medium">{user?.phone || 'Not set'}</p>
            </div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Edit Profile
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Job Assignments</p>
              <p className="text-sm text-white/70">Get notified when assigned new jobs</p>
            </div>
            <Switch
              checked={notifications.jobAssignments}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, jobAssignments: checked }))
              }
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Emergency Alerts</p>
              <p className="text-sm text-white/70">Urgent job notifications</p>
            </div>
            <Switch
              checked={notifications.emergencyAlerts}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, emergencyAlerts: checked }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Team Updates</p>
              <p className="text-sm text-white/70">Team member status changes</p>
            </div>
            <Switch
              checked={notifications.teamUpdates}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, teamUpdates: checked }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Approvals</p>
              <p className="text-sm text-white/70">Request approval notifications</p>
            </div>
            <Switch
              checked={notifications.approvals}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, approvals: checked }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">System Updates</p>
              <p className="text-sm text-white/70">App updates and maintenance</p>
            </div>
            <Switch
              checked={notifications.systemUpdates}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, systemUpdates: checked }))
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* App Settings */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Smartphone className="h-5 w-5 mr-2" />
            App Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full justify-start bg-white/5 hover:bg-white/10 text-white">
            <Shield className="h-4 w-4 mr-2" />
            Privacy & Security
          </Button>
          
          <Button className="w-full justify-start bg-white/5 hover:bg-white/10 text-white">
            <Bell className="h-4 w-4 mr-2" />
            Notification Settings
          </Button>
          
          <Button className="w-full justify-start bg-white/5 hover:bg-white/10 text-white">
            <Settings className="h-4 w-4 mr-2" />
            App Preferences
          </Button>
        </CardContent>
      </Card>

      {/* Support */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <HelpCircle className="h-5 w-5 mr-2" />
            Support
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full justify-start bg-white/5 hover:bg-white/10 text-white">
            Help Center
          </Button>
          
          <Button className="w-full justify-start bg-white/5 hover:bg-white/10 text-white">
            Contact Support
          </Button>
          
          <Button className="w-full justify-start bg-white/5 hover:bg-white/10 text-white">
            Report Issue
          </Button>

          <Button className="w-full justify-start bg-white/5 hover:bg-white/10 text-white">
            App Version: 1.0.0
          </Button>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card className="bg-red-900/30 backdrop-blur-md border-red-500/50">
        <CardContent className="p-4">
          <Button 
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaintenanceSettingsTab;