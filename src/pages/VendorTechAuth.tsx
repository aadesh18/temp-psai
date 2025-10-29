import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Settings } from 'lucide-react';
import { toast } from "sonner";

const VendorTechAuth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Mock vendor users
  const vendorUsers = [
    {
      id: '550e8400-e29b-41d4-a716-446655440003',
      email: 'vendor@propertyshield.ai',
      name: 'Field Technician',
      role: 'vendor_tech',
      provider: 'email' as const,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      if (!email || !password) {
        toast.error('Please enter both email and password');
        setIsLoading(false);
        return;
      }
      
      const user = vendorUsers.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
      
      if (user && password === 'password') {
        toast.success('Welcome to VendorShield Pro!');
        // Store user info and redirect to vendor app
        localStorage.setItem('user', JSON.stringify(user));
        navigate('/vendor-tech');
      } else {
        toast.error('Invalid credentials. Use vendor@propertyshield.ai / password');
      }
      
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="flex items-center justify-center bg-red-600 w-12 h-12 rounded-full mb-2">
            <Settings className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-red-900">VendorShield Pro</h1>
          <p className="text-sm text-muted-foreground text-center">Field Technician Portal</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="vendor@propertyshield.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Access VendorShield Pro'}
          </Button>
          
          <div className="text-center text-xs text-muted-foreground mt-4 p-3 bg-red-50 rounded-md">
            <p className="font-semibold mb-1">Vendor Credentials:</p>
            <p>vendor@propertyshield.ai / password</p>
          </div>
          
          <div className="text-center mt-4">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="text-xs"
            >
              ← Back to Main Login
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VendorTechAuth;