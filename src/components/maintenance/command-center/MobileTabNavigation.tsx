
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Brain, 
  Users, 
  BarChart3,
  Zap,
  Target,
  TrendingUp,
  AlertTriangle,
  Settings,
  Bell,
  Plug,
  Cpu,
  Sparkles,
  Database,
  Menu,
  X
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface MobileTabNavigationProps {
  selectedTab: string;
  onTabChange: (value: string) => void;
}

const MobileTabNavigation: React.FC<MobileTabNavigationProps> = ({
  selectedTab,
  onTabChange
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabCategories = [
    {
      title: 'Core Operations',
      tabs: [
        { id: 'executive', title: 'Executive', icon: BarChart3, color: 'text-blue-400' },
        { id: 'team-ops', title: 'Team Ops', icon: Users, color: 'text-green-400' },
        { id: 'vendor-network', title: 'Vendor Network', icon: Zap, color: 'text-yellow-400' },
      ]
    },
    {
      title: 'AI & Intelligence',
      tabs: [
        { id: 'ai-command', title: 'AI Command', icon: Brain, color: 'text-purple-400' },
        { id: 'ai-decisions', title: 'AI Decisions', icon: Target, color: 'text-red-400' },
        { id: 'predictive', title: 'Predictive', icon: TrendingUp, color: 'text-cyan-400' },
        { id: 'prioritization', title: 'Priority AI', icon: AlertTriangle, color: 'text-orange-400' },
      ]
    },
    {
      title: 'Machine Learning',
      tabs: [
        { id: 'ml-optimization', title: 'ML Optimize', icon: Cpu, color: 'text-indigo-400' },
        { id: 'ai-features', title: 'AI Features', icon: Sparkles, color: 'text-pink-400' },
        { id: 'model-training', title: 'Training', icon: Database, color: 'text-teal-400' },
      ]
    },
    {
      title: 'Automation',
      tabs: [
        { id: 'automation', title: 'Automation', icon: Settings, color: 'text-gray-400' },
        { id: 'notifications', title: 'Notifications', icon: Bell, color: 'text-blue-300' },
        { id: 'integrations', title: 'Integrations', icon: Plug, color: 'text-green-300' },
      ]
    }
  ];

  const allTabs = tabCategories.flatMap(category => category.tabs);
  const currentTab = allTabs.find(tab => tab.id === selectedTab);

  const handleTabSelect = (tabId: string) => {
    onTabChange(tabId);
    setIsMenuOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Current Tab Display */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 border border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {currentTab && (
              <>
                <currentTab.icon className={`h-5 w-5 ${currentTab.color} flex-shrink-0`} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-medium text-sm truncate">
                    {currentTab.title}
                  </h3>
                  <p className="text-xs text-gray-400">
                    Active Module
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Tab Menu Trigger */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button size="sm" variant="outline" className="flex-shrink-0">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[80vh] bg-gray-900 border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Command Center Modules</h2>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <ScrollArea className="h-full">
                <div className="space-y-6 pb-6">
                  {tabCategories.map((category) => (
                    <div key={category.title}>
                      <h3 className="text-sm font-medium text-gray-300 mb-3">
                        {category.title}
                      </h3>
                      <div className="grid grid-cols-1 gap-2">
                        {category.tabs.map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => handleTabSelect(tab.id)}
                            className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                              selectedTab === tab.id
                                ? 'bg-red-500/20 border-red-500/50 text-white'
                                : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700/50'
                            }`}
                          >
                            <tab.icon className={`h-5 w-5 ${tab.color}`} />
                            <div className="text-left">
                              <div className="font-medium text-sm">
                                {tab.title}
                              </div>
                            </div>
                            {selectedTab === tab.id && (
                              <Badge className="ml-auto bg-red-500 text-white">
                                Active
                              </Badge>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Quick Access Tabs (Horizontal Scroll) */}
      <ScrollArea className="w-full">
        <div className="flex gap-2 pb-2">
          {allTabs.slice(0, 6).map((tab) => (
            <Button
              key={tab.id}
              size="sm"
              variant={selectedTab === tab.id ? "default" : "outline"}
              onClick={() => onTabChange(tab.id)}
              className={`flex-shrink-0 ${
                selectedTab === tab.id
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              <tab.icon className="h-3 w-3 mr-1" />
              <span className="text-xs">{tab.title}</span>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default MobileTabNavigation;
