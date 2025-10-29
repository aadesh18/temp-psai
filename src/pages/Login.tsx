
import React from 'react';
import AuthForm from '@/components/auth/AuthForm';

interface LoginProps {
  onLogin: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <AuthForm onLogin={onLogin} />
    </div>
  );
};

export default Login;
