import React, { useState } from 'react';
import { Plus, X, AlertCircle, MessageSquarePlus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface FloatingActionButtonProps {
  onReportIssue: () => void;
  onPostUpdate: () => void;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onReportIssue,
  onPostUpdate,
}) => {
  const [open, setOpen] = useState(false);
  
  const handleAction = (action: () => void) => {
    setOpen(false);
    action();
  };
  
  return (
    <>
      {/* FAB Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full shadow-2xl hover:shadow-3d-red-hover transition-all duration-300 transform hover:scale-110 active:scale-95 z-40 flex items-center justify-center group animate-bounce-gentle"
      >
        {/* Pulse ring effect */}
        <div className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-20" />
        <Plus className="h-8 w-8 text-white group-hover:rotate-90 transition-transform duration-300 relative z-10" />
      </button>
      
      {/* Action Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-white rounded-3xl border-0 p-0 max-w-sm">
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors z-50"
          >
            <X className="h-5 w-5 text-white" />
          </button>
          
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="text-2xl font-bold text-gray-900">
              Quick Actions
            </DialogTitle>
          </DialogHeader>
          
          <div className="p-6 pt-2 space-y-3">
            {/* Report Issue */}
            <Button
              onClick={() => handleAction(onReportIssue)}
              className="w-full h-16 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-2xl shadow-lg text-lg font-semibold justify-start px-6 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              <AlertCircle className="h-6 w-6 mr-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 relative z-10" />
              <span className="relative z-10">Report Issue</span>
            </Button>
            
            {/* Post Update */}
            <Button
              onClick={() => handleAction(onPostUpdate)}
              className="w-full h-16 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-2xl shadow-lg text-lg font-semibold justify-start px-6 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              <MessageSquarePlus className="h-6 w-6 mr-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 relative z-10" />
              <span className="relative z-10">Post Update</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FloatingActionButton;
