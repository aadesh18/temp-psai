import React, { Component, ErrorInfo } from 'react';
import { theme as themeTokens } from '../theme/tokens';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  tokens: typeof themeTokens;
  getColor: (path: string) => string;
  getSpacing: (key: keyof typeof themeTokens.spacing) => string;
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);

const getInitialTheme = (): Theme => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme as Theme;
      }
      
      // Default to dark mode for dashboard page
      const currentPath = window.location.pathname;
      if (currentPath === '/dashboard' || currentPath.startsWith('/dashboard/')) {
        return 'dark';
      }
    }
  } catch (error) {
    console.warn('Failed to access localStorage for theme:', error);
  }
  return 'light';
};

// Inner provider that uses hooks normally
const ThemeProviderInner = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = React.useState<Theme>(getInitialTheme);

  React.useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        if (window.localStorage) {
          localStorage.setItem('theme', theme);
        }
      }
    } catch (error) {
      console.warn('Failed to update theme:', error);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Helper function to get color based on current theme
  const getColor = (path: string): string => {
    const keys = path.split('.');
    let value: any = themeTokens.colors;

    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        console.warn(`Color path "${path}" not found in theme tokens`);
        return '';
      }
    }

    return typeof value === 'string' ? value : '';
  };

  // Helper function to get spacing
  const getSpacing = (key: keyof typeof themeTokens.spacing): string => {
    return themeTokens.spacing[key];
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, tokens: themeTokens, getColor, getSpacing }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Error boundary that falls back to rendering children without theme context
class ThemeBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError(_error: Error) { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.warn('ThemeProvider error caught:', error, info); }
  render() { return this.state.hasError ? this.props.fallback : this.props.children; }
}

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeBoundary fallback={<>{children}</>}>
      <ThemeProviderInner>{children}</ThemeProviderInner>
    </ThemeBoundary>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
