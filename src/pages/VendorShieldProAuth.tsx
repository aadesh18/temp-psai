import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Eye, EyeOff, Building2, Mail, Phone, Globe, Users, ShieldCheck, Sparkles } from 'lucide-react';
const VendorShieldProAuth: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (loginData.email === 'admin@vendorshield.com' && loginData.password === 'testpassword123') {
        // For demo purposes, we'll create a mock session
        // In production, this would go through proper Supabase auth
        
        // Create a demo user with VendorShield Pro role
        const demoUser = {
          id: '550e8400-e29b-41d4-a716-446655440010',
          email: 'admin@vendorshield.com',
          name: 'John Admin',
          role: 'vendorshield_company_admin' as const,
          assignedProperties: [],
          companyId: 'test-company-id',
          preferences: {
            email: true,
            sms: true,
            push: true,
            emergencyOnly: false,
            maintenanceUpdates: true,
            vendorCommunications: true
          },
          isActive: true,
          createdAt: new Date().toISOString()
        };
        
        // Store user in localStorage for demo purposes
        localStorage.setItem('user', JSON.stringify(demoUser));
        
        // Navigate to VendorShield Pro dashboard
        navigate('/vendorshield-pro');
      } else {
        setError('Invalid credentials. Please use the demo credentials.');
      }
    } catch (error: any) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('Sign up functionality will be available soon. Please use the demo login for now.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-black to-red-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]"></div>
      
      <Card className="w-full max-w-2xl bg-black/20 backdrop-blur-xl border-white/20 relative z-10">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white/20 rounded-full">
              <ShieldCheck className="h-12 w-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            <Sparkles className="h-8 w-8 text-red-400" />
            VendorShield Pro
          </CardTitle>
          <p className="text-white/80 text-lg">
            Revolutionary Vendor Management Platform
          </p>
        </CardHeader>

        <CardContent>
          {error && (
            <Alert className="mb-4 bg-red-500/20 border-red-500/30 text-white">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="mb-4 bg-green-500/20 border-green-500/30 text-white">
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 bg-white/10 mb-6">
              <TabsTrigger value="login" className="data-[state=active]:bg-white/20">
                Sign In
              </TabsTrigger>
              <TabsTrigger value="signup" className="data-[state=active]:bg-white/20">
                Start Free Trial
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={loginData.email}
                    onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={loginData.password}
                      onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                      required
                      className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-0 top-0 h-full px-3 text-white/60 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold"
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>

              <div className="text-center mt-6 p-4 bg-white/5 rounded-lg">
                <p className="text-white/80 text-sm font-semibold mb-2">Demo Credentials:</p>
                <p className="text-white/70 text-sm">
                  <strong>Email:</strong> admin@vendorshield.com<br />
                  <strong>Password:</strong> testpassword123
                </p>
              </div>
            </TabsContent>

            <TabsContent value="signup" className="space-y-6">
              <form onSubmit={handleSignUp} className="space-y-6">
                <div className="text-center space-y-4">
                  <h3 className="text-lg font-semibold text-white flex items-center justify-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Sign Up Coming Soon
                  </h3>
                  <p className="text-white/80">
                    Full registration will be available soon. For now, please use the demo login to explore VendorShield Pro.
                  </p>
                  <Button
                    type="button"
                    onClick={() => setActiveTab('login')}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold"
                  >
                    Try Demo Login
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorShieldProAuth;