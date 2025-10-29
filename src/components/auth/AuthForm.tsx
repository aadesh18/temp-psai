
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AuthFormProps } from '@/types/auth-form';
import { useAuthForm } from '@/hooks/useAuthForm';
import AuthHeader from './AuthHeader';
import LoginTab from './LoginTab';
import SignupTab from './SignupTab';
import DemoCredentials from './DemoCredentials';
import QuickAccessButtons from './QuickAccessButtons';

const AuthForm: React.FC<AuthFormProps> = ({ onLogin }) => {
  const { isLoading, handleLogin, handleSignup, navigate } = useAuthForm(onLogin);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
      <AuthHeader />
      
      <Tabs defaultValue="login">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        
        <TabsContent value="login">
          <LoginTab onLogin={handleLogin} isLoading={isLoading} />
          <DemoCredentials />
          <QuickAccessButtons onNavigate={navigate} />
        </TabsContent>
        
        <TabsContent value="signup">
          <SignupTab onSignup={handleSignup} isLoading={isLoading} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AuthForm;
