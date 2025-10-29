
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, AlertTriangle } from 'lucide-react';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import QuickMessageModal from '@/components/communications/QuickMessageModal';
import QuickAlertModal from '@/components/communications/QuickAlertModal';

interface DashboardHeaderProps {
  user: User | null;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ user }) => {
  const navigate = useNavigate();
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  const handleMessageClick = () => {
    setIsMessageModalOpen(true);
  };

  const handleCloseMessageModal = () => {
    setIsMessageModalOpen(false);
  };

  const handleAlertClick = () => {
    setIsAlertModalOpen(true);
  };

  const handleCloseAlertModal = () => {
    setIsAlertModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col space-y-6">
        {/* Top Header - Modern Next.js-like design */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="animate-slide-up">
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#E62727] via-[#c71f1f] to-[#E62727] dark:from-gray-100 dark:via-gray-200 dark:to-gray-100 bg-clip-text text-transparent mb-2">
              Good Morning!
            </h1>
            <p className="text-base text-gray-700 dark:text-gray-300 font-medium">AI-Enabled Property Orchestration Platform</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full animate-pulse"></span>
              Welcome back, {user?.name || 'User'} • {currentTime}
            </p>
          </div>
          
          <div className="flex items-center gap-3 self-start sm:self-auto">
            {(user?.role === 'admin' || user?.role === 'manager') && (
              <>
                <Button 
                  onClick={handleMessageClick}
                  variant="outline"
                  size="sm"
                  className="hidden sm:flex"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  <span>Message</span>
                </Button>
                
                <Button 
                  onClick={handleAlertClick}
                  variant="outline"
                  size="sm"
                  className="hidden sm:flex"
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  <span>Alert</span>
                </Button>
              </>
            )}
          </div>
        </div>
        
        {/* Mobile Action Buttons */}
        {(user?.role === 'admin' || user?.role === 'manager') && (
          <div className="flex sm:hidden gap-3">
            <Button 
              onClick={handleMessageClick}
              variant="outline"
              className="flex-1"
              size="sm"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              <span>Send Message</span>
            </Button>
            <Button 
              onClick={handleAlertClick}
              variant="outline"
              className="flex-1"
              size="sm"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              <span>Create Alert</span>
            </Button>
          </div>
        )}
      </div>

      {/* Quick Message Modal */}
      <QuickMessageModal
        isOpen={isMessageModalOpen}
        onClose={handleCloseMessageModal}
        currentUser={user}
      />

      {/* Quick Alert Modal */}
      <QuickAlertModal
        isOpen={isAlertModalOpen}
        onClose={handleCloseAlertModal}
        currentUser={user}
      />
    </>
  );
};

export default DashboardHeader;
