import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LogOut, Settings } from 'lucide-react';

interface VendorHeaderProps {
  user: any;
  isClocked: boolean;
  currentStatus: string;
  onLogout?: () => void;
  onSettingsClick?: () => void;
}

const VendorHeader: React.FC<VendorHeaderProps> = ({ user, isClocked, currentStatus, onLogout, onSettingsClick }) => {
  const handleLogout = () => {
    localStorage.removeItem('vendorTechUser');
    if (onLogout) {
      onLogout();
    }
    window.location.href = '/vendor-tech';
  };

  return (
    <div className="bg-black/20 backdrop-blur-sm border-b border-white/10 px-4 py-3 safe-area-pt">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 ring-2 ring-white/20">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-red-600 text-white">
              {user?.name?.split(' ').map((n: string) => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-white">{user?.name}</p>
            <p className="text-sm text-red-100">Technician</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={`${isClocked ? 'bg-green-600' : 'bg-gray-600'} text-white shadow-sm`}>
            {currentStatus}
          </Badge>
          <Button
            onClick={onSettingsClick}
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/10 p-2"
          >
            <Settings className="h-4 w-4" />
          </Button>
          <Button
            onClick={handleLogout}
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/10 p-2"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VendorHeader;