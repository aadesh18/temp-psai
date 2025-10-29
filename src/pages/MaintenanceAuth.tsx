import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Wrench, Eye, EyeOff } from 'lucide-react';
import { toast } from "sonner";

const MaintenanceAuth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Mock maintenance users
  const maintenanceUsers = [
    {
      id: '550e8400-e29b-41d4-a716-446655440006',
      email: 'maintenance@propertyshield.ai',
      name: 'Maintenance Technician',
      role: 'maintenance_tech',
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
      
      const user = maintenanceUsers.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
      
      if (user && password === 'password') {
        toast.success('Welcome to MaintShield!');
        // Store user info and redirect to maintenance app
        localStorage.setItem('user', JSON.stringify(user));
        navigate('/maintenance-team');
      } else {
        toast.error('Invalid credentials. Use maintenance@propertyshield.ai / password');
      }
      
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="flex items-center justify-center bg-blue-600 w-12 h-12 rounded-full mb-2">
            <Wrench className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-blue-900">MaintShield</h1>
          <p className="text-sm text-muted-foreground text-center">Maintenance Team Portal</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="maintenance@propertyshield.ai"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Access MaintShield'}
          </Button>
          
          <div className="text-center text-xs text-muted-foreground mt-4 p-3 bg-blue-50 rounded-md">
            <p className="font-semibold mb-1">Maintenance Credentials:</p>
            <p>maintenance@propertyshield.ai / password</p>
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

export default MaintenanceAuth;