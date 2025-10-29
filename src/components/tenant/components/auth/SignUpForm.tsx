import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Key, Eye, EyeOff } from 'lucide-react';
import { AppBranding } from '@/types/tenant';

interface SignUpFormProps {
  onSubmit: (email: string, password: string, propertyCode: string, unitNumber: string) => void;
  loading: boolean;
  error: string;
  branding: AppBranding;
  initialPropertyCode?: string;
}

const SignUpForm: React.FC<SignUpFormProps> = ({ 
  onSubmit, 
  loading, 
  error, 
  branding, 
  initialPropertyCode 
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [propertyCode, setPropertyCode] = useState(initialPropertyCode || '');
  const [unitNumber, setUnitNumber] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(email, password, propertyCode, unitNumber);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          className="text-gray-900 placeholder:text-gray-500"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="text-gray-900 placeholder:text-gray-500 pr-10"
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="propertyCode">Property Code</Label>
        <div className="relative">
          <Key className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="propertyCode"
            value={propertyCode}
            onChange={(e) => setPropertyCode(e.target.value)}
            placeholder="Enter your property code"
            className="pl-10 text-gray-900 placeholder:text-gray-500"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="unitNumber">Unit Number</Label>
        <Input
          id="unitNumber"
          value={unitNumber}
          onChange={(e) => setUnitNumber(e.target.value)}
          placeholder="e.g., 4B, 201, House #15"
          className="text-gray-900 placeholder:text-gray-500"
          required
        />
      </div>

      <Button 
        type="submit" 
        className="w-full"
        disabled={loading}
        style={{
          backgroundColor: branding.primaryColor,
          borderColor: branding.primaryColor
        }}
      >
        {loading ? 'Please wait...' : 'Create Account'}
      </Button>
    </form>
  );
};

export default SignUpForm;