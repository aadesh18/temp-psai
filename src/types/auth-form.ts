import { UserRole } from '@/types/user';

export interface AuthFormProps {
  onLogin: (user: any) => void;
}

export interface MockUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  provider: 'email';
  createdAt: string;
  lastLogin: string;
}

export interface AuthFormState {
  email: string;
  password: string;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}