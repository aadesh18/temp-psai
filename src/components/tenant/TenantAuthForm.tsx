import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TenantAuthFormProps } from '@/types/tenant';
import { useTenantAuth } from '@/hooks/useTenantAuth';

// Components
import AuthFormHeader from './components/auth/AuthFormHeader';
import LoginForm from './components/auth/LoginForm';
import SignUpForm from './components/auth/SignUpForm';

const TenantAuthForm: React.FC<TenantAuthFormProps> = ({ 
  propertyCode: initialPropertyCode,
  branding = {
    appName: 'PropertyShield Tenant',
    primaryColor: '#E62727',
    secondaryColor: '#000000'
  }
}) => {
  const [isLogin, setIsLogin] = useState(true);
  const { loading, error, setError, handleLogin, handleSignUp } = useTenantAuth();

  const onLogin = (email: string, password: string) => {
    handleLogin(email, password);
  };

  const onSignUp = async (email: string, password: string, propertyCode: string, unitNumber: string) => {
    const success = await handleSignUp(email, password, propertyCode, unitNumber);
    if (success) {
      setIsLogin(true);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: `linear-gradient(135deg, ${branding.primaryColor}20 0%, ${branding.secondaryColor}40 100%)`
      }}
    >
      <Card className="w-full max-w-md">
        <AuthFormHeader branding={branding} isLogin={isLogin} />
        
        <CardContent>
          {isLogin ? (
            <LoginForm
              onSubmit={onLogin}
              loading={loading}
              error={error}
              branding={branding}
            />
          ) : (
            <SignUpForm
              onSubmit={onSignUp}
              loading={loading}
              error={error}
              branding={branding}
              initialPropertyCode={initialPropertyCode}
            />
          )}

          <div className="text-center space-y-2 mt-4">
            <Button
              type="button"
              variant="link"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-sm"
              style={{ color: branding.primaryColor }}
            >
              {isLogin 
                ? "Don't have an account? Sign up" 
                : "Already have an account? Sign in"
              }
            </Button>
            
            {isLogin && (
              <div className="text-xs text-muted-foreground">
                Need help? Contact your property manager
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TenantAuthForm;