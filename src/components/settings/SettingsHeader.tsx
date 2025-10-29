
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronRight, Home, Save, X } from 'lucide-react';

const SettingsHeader: React.FC = () => {
  const location = useLocation();
  
  const getBreadcrumbs = () => {
    const path = location.pathname;
    const segments = path.split('/').filter(Boolean);
    
    const breadcrumbs = [
      { name: 'Home', href: '/dashboard' },
      { name: 'Settings', href: '/settings' }
    ];
    
    if (segments.length > 1) {
      const settingsPage = segments[1];
      const pageNames: Record<string, string> = {
        'account': 'Account & Profile',
        'organization': 'Organization',
        'notifications': 'Notifications',
        'security': 'Security',
        'integrations': 'Integrations',
        'appearance': 'Appearance',
        'data': 'Data & Privacy',
        'billing': 'Billing & Usage'
      };
      
      if (pageNames[settingsPage]) {
        breadcrumbs.push({
          name: pageNames[settingsPage],
          href: `/settings/${settingsPage}`
        });
      }
    }
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();
  const currentPage = breadcrumbs[breadcrumbs.length - 1];

  return (
    <header className="border-b border-red-300/20 bg-gray-900/30 backdrop-blur-sm">
      <div className="px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            {/* Breadcrumbs */}
            <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-2">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={crumb.href}>
                  {index > 0 && <ChevronRight className="h-4 w-4" />}
                  <Link
                    to={crumb.href}
                    className={`
                      hover:text-white transition-colors
                      ${index === breadcrumbs.length - 1 ? 'text-white font-medium' : 'hover:text-red-300'}
                    `}
                  >
                    {crumb.name}
                  </Link>
                </React.Fragment>
              ))}
            </nav>
            
            {/* Page Title */}
            <h1 className="text-2xl font-bold text-white">
              {currentPage.name}
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              <X className="h-4 w-4 mr-2" />
              Discard Changes
            </Button>
            <Button
              size="sm"
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default SettingsHeader;
