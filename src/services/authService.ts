
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'vendor' | 'maintenance' | 'resident' | 'tenant' | 'insurance_adjuster';
  avatar?: string;
  provider: 'email' | 'google';
  createdAt: string;
  lastLogin: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface GoogleAuthResponse {
  token: string;
  user: AuthUser;
}

class AuthService {
  private readonly GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  
  async loginWithEmail(credentials: LoginCredentials): Promise<AuthUser> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data - in real app, this would come from your backend
    const mockUser: AuthUser = {
      id: '1',
      email: credentials.email,
      name: credentials.email.split('@')[0],
      role: 'admin',
      provider: 'email',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    
    return mockUser;
  }
  
  async loginWithGoogle(): Promise<AuthUser> {
    if (!this.GOOGLE_CLIENT_ID) {
      throw new Error('Google Client ID not configured');
    }
    
    // Initialize Google OAuth (this would use Google's SDK in real implementation)
    return new Promise((resolve, reject) => {
      // Mock Google authentication
      setTimeout(() => {
        const mockGoogleUser: AuthUser = {
          id: 'google-123',
          email: 'user@example.com',
          name: 'Google User',
          role: 'manager',
          avatar: 'https://via.placeholder.com/40',
          provider: 'google',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        };
        resolve(mockGoogleUser);
      }, 1500);
    });
  }
  
  async resetPassword(email: string): Promise<void> {
    // Simulate password reset
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Password reset email sent to: ${email}`);
  }
  
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    // Simulate password change
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Password changed successfully');
  }
  
  logout(): void {
    localStorage.removeItem('user');
    // Clear any Google auth tokens if using Google - with proper null checking
    if (typeof window !== 'undefined' && window.google?.accounts?.id) {
      window.google.accounts.id.disableAutoSelect();
    }
  }
  
  getCurrentUser(): AuthUser | null {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  }
  
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }
  
  hasRole(requiredRoles: string | string[]): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;
    
    const roles = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
    return roles.includes(user.role);
  }
}

export const authService = new AuthService();
