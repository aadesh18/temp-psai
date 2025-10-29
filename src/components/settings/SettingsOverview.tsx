
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { 
  User, 
  Building, 
  Bell, 
  Shield, 
  Plug, 
  Palette, 
  Database, 
  CreditCard,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react';

const SettingsOverview: React.FC = () => {
  const { user } = useAuth();
  
  const quickActions = [
    {
      title: 'Update Profile',
      description: 'Change your name, email, or profile picture',
      icon: User,
      href: '/settings/account',
      status: 'complete' as const
    },
    {
      title: 'Enable 2FA',
      description: 'Secure your account with two-factor authentication',
      icon: Shield,
      href: '/settings/security',
      status: 'pending' as const
    },
    {
      title: 'Notification Preferences',
      description: 'Customize when and how you receive notifications',
      icon: Bell,
      href: '/settings/notifications',
      status: 'complete' as const
    },
    {
      title: 'Theme Settings',
      description: 'Switch between light and dark themes',
      icon: Palette,
      href: '/settings/appearance',
      status: 'complete' as const
    }
  ];

  const adminActions = [
    {
      title: 'Team Management',
      description: 'Invite users and manage team permissions',
      icon: Building,
      href: '/settings/organization',
      status: 'action-needed' as const
    },
    {
      title: 'API Integration',
      description: 'Manage API keys and webhook endpoints',
      icon: Plug,
      href: '/settings/integrations',
      status: 'complete' as const
    },
    {
      title: 'Billing & Usage',
      description: 'View subscription details and usage metrics',
      icon: CreditCard,
      href: '/settings/billing',
      status: 'complete' as const
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-400" />;
      case 'action-needed':
        return <AlertTriangle className="h-5 w-5 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'complete':
        return <Badge variant="secondary" className="bg-green-900/30 text-green-300 border-green-700">Complete</Badge>;
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-900/30 text-yellow-300 border-yellow-700">Pending</Badge>;
      case 'action-needed':
        return <Badge variant="secondary" className="bg-red-900/30 text-red-300 border-red-700">Action Needed</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name}!</h2>
        <p className="text-gray-300">
          Manage your account settings, preferences, and organization configuration from here.
        </p>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Card key={action.title} className="group hover:shadow-3d-hover transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className="h-6 w-6 text-red-400" />
                      <div>
                        <CardTitle className="text-lg text-white">{action.title}</CardTitle>
                        <CardDescription className="text-gray-400 text-sm">
                          {action.description}
                        </CardDescription>
                      </div>
                    </div>
                    {getStatusIcon(action.status)}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    {getStatusBadge(action.status)}
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="text-red-300 hover:text-white hover:bg-red-600/20"
                    >
                      <Link to={action.href}>
                        Configure
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Admin Actions */}
      {(user?.role === 'admin' || user?.role === 'manager') && (
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Organization Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {adminActions.map((action) => {
              const Icon = action.icon;
              return (
                <Card key={action.title} className="group hover:shadow-3d-hover transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-blue-400" />
                        <div>
                          <CardTitle className="text-lg text-white">{action.title}</CardTitle>
                          <CardDescription className="text-gray-400 text-sm">
                            {action.description}
                          </CardDescription>
                        </div>
                      </div>
                      {getStatusIcon(action.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between">
                      {getStatusBadge(action.status)}
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="text-blue-300 hover:text-white hover:bg-blue-600/20"
                      >
                        <Link to={action.href}>
                          Manage
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Data & Privacy Quick Access */}
      <Card className="border-yellow-500/20 bg-yellow-900/10">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Database className="h-6 w-6 text-yellow-400" />
            <div>
              <CardTitle className="text-white">Data & Privacy</CardTitle>
              <CardDescription className="text-gray-300">
                Manage your data, privacy settings, and export options
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-yellow-600 text-yellow-300 hover:bg-yellow-600/20"
            >
              <Link to="/settings/data">
                View Privacy Settings
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-yellow-600 text-yellow-300 hover:bg-yellow-600/20"
            >
              <Link to="/settings/data">
                Export My Data
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsOverview;
