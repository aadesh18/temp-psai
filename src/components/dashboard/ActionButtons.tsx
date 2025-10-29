
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  AlertTriangle, 
  FileText, 
  Users, 
  Settings,
  Zap,
  Download,
  ArrowUpRight
} from 'lucide-react';

const ActionButtons = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: 'Build Emergency Plan',
      description: 'Create comprehensive emergency response plans',
      icon: AlertTriangle,
      gradient: 'from-blue-500 via-blue-600 to-blue-700',
      hoverGradient: 'hover:from-blue-600 hover:via-blue-700 hover:to-blue-800',
      shadowColor: 'shadow-blue-500/25',
      textColor: 'text-white',
      iconBg: 'bg-white/20',
      iconColor: 'text-white',
      action: () => navigate('/emergency-plan-builder')
    },
    {
      title: 'Add Property',
      description: 'Onboard a new property to the system',
      icon: Plus,
      gradient: 'from-green-500 via-green-600 to-green-700',
      hoverGradient: 'hover:from-green-600 hover:via-green-700 hover:to-green-800',
      shadowColor: 'shadow-green-500/25',
      textColor: 'text-white',
      iconBg: 'bg-white/20',
      iconColor: 'text-white',
      action: () => navigate('/properties/add')
    },
    {
      title: 'Generate Report',
      description: 'Create readiness and compliance reports',
      icon: Download,
      gradient: 'from-purple-500 via-purple-600 to-purple-700',
      hoverGradient: 'hover:from-purple-600 hover:via-purple-700 hover:to-purple-800',
      shadowColor: 'shadow-purple-500/25',
      textColor: 'text-white',
      iconBg: 'bg-white/20',
      iconColor: 'text-white',
      action: () => navigate('/reports')
    }
  ];

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="p-2 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <p className="text-gray-600 text-sm">Streamline your workflow with one-click actions</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <Button
                key={index}
                onClick={action.action}
                variant="outline"
                className="p-4 h-auto flex-col items-start text-left hover:bg-gray-50 transition-all group relative min-h-[100px]"
              >
                <div className="w-full h-full flex flex-col">
                  <div className="flex items-center justify-between mb-3 w-full">
                    <div className={`p-2 bg-gradient-to-br ${action.gradient} rounded-lg`}>
                      <IconComponent className="h-4 w-4 text-white" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all text-gray-400" />
                  </div>
                  
                  <div className="space-y-1 flex-1 flex flex-col justify-center">
                    <h3 className="font-semibold text-sm leading-tight text-gray-900">{action.title}</h3>
                    <p className="text-xs leading-relaxed text-gray-600">{action.description}</p>
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default ActionButtons;
