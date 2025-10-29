import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Eye, EyeOff, Building2, Mail, Phone, Globe, Users, ShieldCheck, Sparkles } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { UserRole } from '@/types';

interface CompanyFormData {
  companyName: string;
  companyEmail: string;
  companyPhone: string;
  websiteUrl: string;
  primaryContactName: string;
  primaryContactEmail: string;
  primaryContactPhone: string;
  city: string;
  state: string;
  subscriptionTier: 'basic' | 'professional' | 'enterprise';
}

interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  jobTitle: string;
  role: UserRole;
}

const VendorShieldProAuthForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const [companyData, setCompanyData] = useState<CompanyFormData>({
    companyName: '',
    companyEmail: '',
    companyPhone: '',
    websiteUrl: '',
    primaryContactName: '',
    primaryContactEmail: '',
    primaryContactPhone: '',
    city: '',
    state: '',
    subscriptionTier: 'basic'
  });

  const [userData, setUserData] = useState<UserFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    jobTitle: '',
    role: 'vendorshield_company_admin'
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginData.email,
        password: loginData.password,
      });

      if (error) throw error;

      if (data.user) {
        // Check if user has VendorShield Pro profile
        const { data: profile } = await supabase
          .from('vendorshield_profiles')
          .select('*')
          .eq('user_id', data.user.id)
          .single();

        if (!profile) {
          setError('This account is not registered for VendorShield Pro. Please sign up first.');
          await supabase.auth.signOut();
          return;
        }

        // Redirect will happen automatically via auth state change
        window.location.href = '/vendorshield-pro';
      }
    } catch (error: any) {
      setError(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: userData.email,
        password: userData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/vendorshield-pro`,
          data: {
            first_name: userData.firstName,
            last_name: userData.lastName,
            role: userData.role
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        // Create company record
        const { data: companyRecord, error: companyError } = await supabase
          .from('vendorshield_companies')
          .insert({
            company_name: companyData.companyName,
            company_email: companyData.companyEmail,
            company_phone: companyData.companyPhone,
            website_url: companyData.websiteUrl,
            primary_contact_name: companyData.primaryContactName,
            primary_contact_email: companyData.primaryContactEmail,
            primary_contact_phone: companyData.primaryContactPhone,
            city: companyData.city,
            state: companyData.state,
            subscription_tier: companyData.subscriptionTier,
            subscription_status: 'trial'
          })
          .select()
          .single();

        if (companyError) throw companyError;

        // Create user profile
        const { error: profileError } = await supabase
          .from('vendorshield_profiles')
          .insert({
            user_id: authData.user.id,
            vendorshield_company_id: companyRecord.id,
            role: userData.role,
            first_name: userData.firstName,
            last_name: userData.lastName,
            email: userData.email,
            phone: userData.phone,
            job_title: userData.jobTitle
          });

        if (profileError) throw profileError;

        setSuccess('Account created successfully! Please check your email to verify your account, then log in.');
        setActiveTab('login');
      }
    } catch (error: any) {
      setError(error.message || 'Sign up failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'microsoft') => {
    setError('');
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: provider === 'microsoft' ? 'azure' : provider,
        options: {
          redirectTo: `${window.location.origin}/vendorshield-pro`
        }
      });

      if (error) throw error;
    } catch (error: any) {
      setError(error.message || `${provider} login failed.`);
      setLoading(false);
    }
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

              <div className="flex items-center gap-4">
                <Separator className="flex-1 bg-white/20" />
                <span className="text-white/60 text-sm">Or continue with</span>
                <Separator className="flex-1 bg-white/20" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin('google')}
                  disabled={loading}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin('microsoft')}
                  disabled={loading}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Building2 className="h-4 w-4 mr-2" />
                  Microsoft
                </Button>
              </div>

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
                {/* Company Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Company Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName" className="text-white">Company Name *</Label>
                      <Input
                        id="companyName"
                        placeholder="Your Company Name"
                        value={companyData.companyName}
                        onChange={(e) => setCompanyData(prev => ({ ...prev, companyName: e.target.value }))}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyEmail" className="text-white">Company Email *</Label>
                      <Input
                        id="companyEmail"
                        type="email"
                        placeholder="company@example.com"
                        value={companyData.companyEmail}
                        onChange={(e) => setCompanyData(prev => ({ ...prev, companyEmail: e.target.value }))}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyPhone" className="text-white">Company Phone</Label>
                      <Input
                        id="companyPhone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={companyData.companyPhone}
                        onChange={(e) => setCompanyData(prev => ({ ...prev, companyPhone: e.target.value }))}
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="websiteUrl" className="text-white">Website</Label>
                      <Input
                        id="websiteUrl"
                        type="url"
                        placeholder="https://yourcompany.com"
                        value={companyData.websiteUrl}
                        onChange={(e) => setCompanyData(prev => ({ ...prev, websiteUrl: e.target.value }))}
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subscriptionTier" className="text-white">Subscription Plan</Label>
                    <Select 
                      value={companyData.subscriptionTier} 
                      onValueChange={(value: 'basic' | 'professional' | 'enterprise') => 
                        setCompanyData(prev => ({ ...prev, subscriptionTier: value }))
                      }
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-white/40">
                        <SelectValue placeholder="Select subscription plan" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-600">
                        <SelectItem value="basic" className="text-white hover:bg-slate-700">
                          Basic - $99/month
                        </SelectItem>
                        <SelectItem value="professional" className="text-white hover:bg-slate-700">
                          Professional - $199/month
                        </SelectItem>
                        <SelectItem value="enterprise" className="text-white hover:bg-slate-700">
                          Enterprise - $399/month
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Primary Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Primary Contact & Account Admin
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-white">First Name *</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        value={userData.firstName}
                        onChange={(e) => setUserData(prev => ({ ...prev, firstName: e.target.value }))}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-white">Last Name *</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        value={userData.lastName}
                        onChange={(e) => setUserData(prev => ({ ...prev, lastName: e.target.value }))}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="userEmail" className="text-white">Email *</Label>
                      <Input
                        id="userEmail"
                        type="email"
                        placeholder="john@company.com"
                        value={userData.email}
                        onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="userPassword" className="text-white">Password *</Label>
                      <div className="relative">
                        <Input
                          id="userPassword"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Create a secure password"
                          value={userData.password}
                          onChange={(e) => setUserData(prev => ({ ...prev, password: e.target.value }))}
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

                    <div className="space-y-2">
                      <Label htmlFor="userPhone" className="text-white">Phone</Label>
                      <Input
                        id="userPhone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={userData.phone}
                        onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jobTitle" className="text-white">Job Title</Label>
                      <Input
                        id="jobTitle"
                        placeholder="CEO, Operations Manager, etc."
                        value={userData.jobTitle}
                        onChange={(e) => setUserData(prev => ({ ...prev, jobTitle: e.target.value }))}
                        className="bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white/40"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3"
                >
                  {loading ? 'Creating Account...' : 'Start Free Trial'}
                </Button>

                <p className="text-center text-white/60 text-sm">
                  By creating an account, you agree to our{' '}
                  <a href="#" className="text-red-400 hover:underline">Terms of Service</a> and{' '}
                  <a href="#" className="text-red-400 hover:underline">Privacy Policy</a>.
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorShieldProAuthForm;