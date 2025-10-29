import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Calendar,
  Settings,
  CreditCard,
  Bell,
  MapPin,
  Clock,
  Award,
  Target,
  Activity,
  Sparkles,
  LogOut,
  MessageSquare,
  DollarSign,
  Brain,
  Smartphone
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import DispatchDashboard from '@/components/vendorshield/dispatch/DispatchDashboard';
import VendorShieldCommunicationsHub from '@/components/vendorshield/communications/VendorShieldCommunicationsHub';
import FieldOperationsHub from '@/components/vendorshield/field-operations/FieldOperationsHub';
import PredictiveAnalyticsHub from '@/components/analytics/PredictiveAnalyticsHub';
import AdvancedIntegrationHub from '@/components/analytics/AdvancedIntegrationHub';
import EconomicIntelligenceEngine from '@/components/analytics/EconomicIntelligenceEngine';
import AIFirstAutomationHub from '@/components/analytics/AIFirstAutomationHub';
import MobileFieldExperience from '@/components/field-tech/MobileFieldExperience';

interface VendorShieldProfile {
  id: string;
  vendorshield_company_id: string;
  role: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  job_title?: string;
  company?: {
    company_name: string;
    subscription_status: string;
    subscription_tier: string;
    onboarding_completed: boolean;
  };
}

const VendorShieldPro: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState<VendorShieldProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Redirect if not authenticated or doesn't have VendorShield Pro role
  if (!user || !['vendorshield_company_admin', 'vendorshield_company_manager', 'vendorshield_coordinator'].includes(user.role)) {
    return <Navigate to="/vendorshield-pro-auth" replace />;
  }

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data, error } = await supabase
          .from('vendorshield_profiles')
          .select(`
            *,
            company:vendorshield_companies(
              company_name,
              subscription_status,
              subscription_tier,
              onboarding_completed
            )
          `)
          .eq('user_id', user.id)
          .single();

        if (error) {
          // If profile doesn't exist, create a demo profile for demo users
          if (error.code === 'PGRST116' && user.email === 'admin@vendorshield.com') {
            setProfile({
              id: 'demo-profile',
              vendorshield_company_id: 'demo-company',
              role: 'vendorshield_company_admin',
              first_name: 'John',
              last_name: 'Demo Admin',
              email: 'admin@vendorshield.com',
              phone: '(555) 123-4567',
              job_title: 'Company Administrator',
              company: {
                company_name: 'Demo VendorShield Company',
                subscription_status: 'active',
                subscription_tier: 'professional',
                onboarding_completed: true
              }
            });
          } else {
            throw error;
          }
        } else {
          setProfile(data);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user.id, user.email]);

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/vendorshield-pro-auth';
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to logout');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 via-black to-red-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading VendorShield Pro...</div>
      </div>
    );
  }

  if (!profile) {
    return <Navigate to="/vendorshield-pro-auth" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-black to-red-900">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      
      {/* Header */}
      <div className="relative z-10 border-b border-white/10 bg-black/20 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-600 rounded-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">VendorShield Pro</h1>
                <p className="text-white/60 text-sm">{profile.company?.company_name}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge 
                variant="outline" 
                className={`border-white/20 ${
                  profile.company?.subscription_status === 'active' 
                    ? 'text-green-400 border-green-400' 
                    : 'text-yellow-400 border-yellow-400'
                }`}
              >
                {profile.company?.subscription_tier?.toUpperCase()} - {profile.company?.subscription_status?.toUpperCase()}
              </Badge>
              
              <div className="flex items-center gap-2 text-white/80">
                <span className="text-sm">{profile.first_name} {profile.last_name}</span>
                <Badge variant="secondary" className="text-xs">
                  {profile.role.replace('vendorshield_', '').replace('_', ' ').toUpperCase()}
                </Badge>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-white/80 hover:text-white hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-11 bg-white/10 backdrop-blur-md border-white/20 mb-8">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-white/20">
              <Activity className="h-4 w-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="jobs" className="data-[state=active]:bg-white/20">
              <Activity className="h-4 w-4 mr-2" />
              Dispatch
            </TabsTrigger>
            <TabsTrigger value="communications" className="data-[state=active]:bg-white/20">
              <MessageSquare className="h-4 w-4 mr-2" />
              Communications
            </TabsTrigger>
            <TabsTrigger value="field-ops" className="data-[state=active]:bg-white/20">
              <Activity className="h-4 w-4 mr-2" />
              Field Ops
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-white/20">
              <TrendingUp className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="integration" className="data-[state=active]:bg-cyan-600">
              <Settings className="h-4 w-4 mr-2" />
              Integration
            </TabsTrigger>
            <TabsTrigger value="economic" className="data-[state=active]:bg-green-600">
              <DollarSign className="h-4 w-4 mr-2" />
              Economic AI
            </TabsTrigger>
            <TabsTrigger value="ai-automation" className="data-[state=active]:bg-purple-600">
              <Brain className="h-4 w-4 mr-2" />
              AI Automation
            </TabsTrigger>
            <TabsTrigger value="mobile-field" className="data-[state=active]:bg-blue-600">
              <Smartphone className="h-4 w-4 mr-2" />
              Mobile Field
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-white/20">
              <Target className="h-4 w-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="team" className="data-[state=active]:bg-white/20">
              <Users className="h-4 w-4 mr-2" />
              Team
            </TabsTrigger>
            <TabsTrigger value="billing" className="data-[state=active]:bg-white/20">
              <CreditCard className="h-4 w-4 mr-2" />
              Billing
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-white/20">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Welcome Message for New Users */}
            {!profile.company?.onboarding_completed && (
              <Card className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-blue-500/30 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Welcome to VendorShield Pro!
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80 mb-4">
                    Complete your company setup to unlock the full power of VendorShield Pro.
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Complete Onboarding
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-sm">Active Jobs</p>
                      <p className="text-2xl font-bold text-white">18</p>
                      <p className="text-green-400 text-xs mt-1">+15% this week</p>
                    </div>
                    <Calendar className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-sm">Monthly Revenue</p>
                      <p className="text-2xl font-bold text-white">$47,850</p>
                      <p className="text-green-400 text-xs mt-1">+23.5% growth</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-sm">Team Members</p>
                      <p className="text-2xl font-bold text-white">12</p>
                      <p className="text-blue-400 text-xs mt-1">8 active now</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-sm">Avg Rating</p>
                      <p className="text-2xl font-bold text-white">4.8</p>
                      <p className="text-yellow-400 text-xs mt-1">156 jobs completed</p>
                    </div>
                    <Award className="h-8 w-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <span>Recent Activity</span>
                  <Badge variant="outline" className="border-green-400 text-green-400">
                    Live
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-red-500/20">
                    <div className="p-2 bg-red-600/20 rounded-lg">
                      <MapPin className="h-4 w-4 text-red-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">Emergency HVAC repair dispatched</p>
                      <p className="text-white/80 text-xs">Oak Manor Apartments - Unit 4B</p>
                      <p className="text-white/60 text-xs mt-0.5">12 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <div className="p-2 bg-green-600/20 rounded-lg">
                      <Clock className="h-4 w-4 text-green-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">Plumbing maintenance completed</p>
                      <p className="text-white/80 text-xs">Sunset Ridge Condos - Unit 12A</p>
                      <p className="text-white/60 text-xs mt-0.5">1 hour ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <div className="p-2 bg-purple-600/20 rounded-lg">
                      <Users className="h-4 w-4 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">New technician onboarded</p>
                      <p className="text-white/80 text-xs">Sarah Martinez joined team</p>
                      <p className="text-white/60 text-xs mt-0.5">3 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <div className="p-2 bg-yellow-600/20 rounded-lg">
                      <Award className="h-4 w-4 text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">5-star review received</p>
                      <p className="text-white/80 text-xs">Maple Street Properties</p>
                      <p className="text-white/60 text-xs mt-0.5">5 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <div className="p-2 bg-blue-600/20 rounded-lg">
                      <DollarSign className="h-4 w-4 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">Payment received</p>
                      <p className="text-white/80 text-xs">$2,450 from PropertyShield Partners</p>
                      <p className="text-white/60 text-xs mt-0.5">6 hours ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jobs">
            <DispatchDashboard userProfile={{
              role: profile.role,
              vendorshield_company_id: profile.vendorshield_company_id
            }} />
          </TabsContent>

          <TabsContent value="communications">
            <VendorShieldCommunicationsHub userProfile={{
              role: profile.role,
              vendorshield_company_id: profile.vendorshield_company_id
            }} />
          </TabsContent>

          <TabsContent value="field-ops">
            <FieldOperationsHub userProfile={{
              role: profile.role,
              vendorshield_company_id: profile.vendorshield_company_id
            }} />
          </TabsContent>

          <TabsContent value="analytics">
            <PredictiveAnalyticsHub userProfile={{
              role: profile.role
            }} />
          </TabsContent>

          <TabsContent value="integration">
            <AdvancedIntegrationHub />
          </TabsContent>

          <TabsContent value="economic">
            <EconomicIntelligenceEngine />
          </TabsContent>

          <TabsContent value="ai-automation">
            <AIFirstAutomationHub />
          </TabsContent>

          <TabsContent value="mobile-field">
            <MobileFieldExperience />
          </TabsContent>

          <TabsContent value="performance">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">Performance analytics coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Team Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">Team management features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Billing & Subscription</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white font-semibold">
                        {profile.company?.subscription_tier?.toUpperCase()} Plan
                      </p>
                      <p className="text-white/60 text-sm">
                        Status: {profile.company?.subscription_status?.toUpperCase()}
                      </p>
                    </div>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      Manage Subscription
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Account Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">Settings panel coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default VendorShieldPro;