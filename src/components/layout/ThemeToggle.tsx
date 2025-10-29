
import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center h-9 w-16 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 dark:from-indigo-600 dark:via-purple-600 dark:to-indigo-600 shadow-md hover:shadow-lg"
      aria-label="Toggle theme"
    >
      {/* Switch Circle */}
      <span
        className={`${
          theme === 'dark' ? 'translate-x-8' : 'translate-x-1'
        } inline-flex items-center justify-center h-7 w-7 transform rounded-full bg-white dark:bg-gray-800 shadow-lg transition-transform duration-300 ease-in-out`}
      >
        {theme === 'light' ? (
          <Sun className="h-4 w-4 text-amber-500" />
        ) : (
          <Moon className="h-4 w-4 text-indigo-400" />
        )}
      </span>
      
      {/* Background Icons */}
      <span className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <Sun className="h-3.5 w-3.5 text-amber-600 opacity-0 dark:opacity-0" />
        <Moon className="h-3.5 w-3.5 text-white opacity-0 dark:opacity-100" />
      </span>
    </button>
  );
};

export default ThemeToggle;
