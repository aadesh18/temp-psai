import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SignupData } from '@/types/auth-form';

interface SignupTabProps {
  onSignup: (signupData: SignupData) => Promise<void>;
  isLoading: boolean;
}

const SignupTab: React.FC<SignupTabProps> = ({ onSignup, isLoading }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'manager'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="first-name">First Name</Label>
          <Input 
            id="first-name" 
            placeholder="John"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="last-name">Last Name</Label>
          <Input 
            id="last-name" 
            placeholder="Doe"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="email-signup">Email</Label>
        <Input 
          id="email-signup" 
          type="email" 
          placeholder="john.doe@example.com"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="password-signup">Password</Label>
        <Input 
          id="password-signup" 
          type="password"
          value={formData.password}
          onChange={(e) => handleInputChange('password', e.target.value)}
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="role">Role</Label>
        <select 
          id="role" 
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
          value={formData.role}
          onChange={(e) => handleInputChange('role', e.target.value)}
        >
          <option value="manager">Property Manager</option>
          <option value="vendor">Vendor</option>
          <option value="maintenance">Maintenance Team</option>
        </select>
      </div>
      
      <Button 
        type="submit" 
        className="w-full bg-shield-red hover:bg-shield-red/90"
        disabled={isLoading}
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>
      
      <p className="text-center text-xs text-muted-foreground">
        By creating an account, you agree to our <a href="#" className="text-shield-red hover:underline">Terms of Service</a> and <a href="#" className="text-shield-red hover:underline">Privacy Policy</a>.
      </p>
    </form>
  );
};

export default SignupTab;