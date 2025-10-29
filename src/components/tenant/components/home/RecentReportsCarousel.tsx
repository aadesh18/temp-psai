import React from 'react';
import { Droplet, Thermometer, Clock, Wrench, Wind, Zap, AlertTriangle } from 'lucide-react';
import { TenantProfile } from '@/types/tenant';
import { useTenantMaintenanceRequests } from '@/hooks/useTenantMaintenanceRequests';
import { formatDistanceToNow } from 'date-fns';

interface RecentReportsCarouselProps {
  tenantProfile: TenantProfile;
}

const RecentReportsCarousel: React.FC<RecentReportsCarouselProps> = ({ tenantProfile }) => {
  const { requests, loading } = useTenantMaintenanceRequests(tenantProfile.id);

  // Icon mapping based on category
  const getIconForCategory = (category: string) => {
    const icons: Record<string, any> = {
      plumbing: Droplet,
      hvac: Thermometer,
      electrical: Zap,
      appliance: Wrench,
      structural: AlertTriangle,
      other: Wind,
    };
    return icons[category?.toLowerCase()] || Wrench;
  };

  // Color mapping based on status
  const getColorsForStatus = (status: string) => {
    const colors: Record<string, { bgGradient: string; statusColor: string; statusText: string }> = {
      pending: {
        bgGradient: 'from-amber-500/30 to-orange-500/30',
        statusColor: 'text-amber-400',
        statusText: 'Pending Review',
      },
      in_progress: {
        bgGradient: 'from-blue-500/30 to-cyan-500/30',
        statusColor: 'text-cyan-400',
        statusText: 'In Progress',
      },
      completed: {
        bgGradient: 'from-green-500/30 to-emerald-500/30',
        statusColor: 'text-green-400',
        statusText: 'Completed',
      },
      cancelled: {
        bgGradient: 'from-gray-500/30 to-slate-500/30',
        statusColor: 'text-gray-400',
        statusText: 'Cancelled',
      },
    };
    return colors[status?.toLowerCase()] || colors.pending;
  };

  if (loading) {
    return (
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-white">My Recent Reports</h3>
        <div className="flex gap-3 animate-pulse">
          <div className="w-64 h-32 bg-white/10 rounded-2xl" />
          <div className="w-64 h-32 bg-white/10 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!requests || requests.length === 0) {
    return (
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-white">My Recent Reports</h3>
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20">
          <Wrench className="h-12 w-12 text-white/40 mx-auto mb-3" />
          <p className="text-white/60 text-sm">No maintenance requests yet</p>
          <p className="text-white/40 text-xs mt-1">Tap the + button to report an issue</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-white">My Recent Reports</h3>
      
      <div className="overflow-x-auto -mx-4 px-4 pb-2 snap-x snap-mandatory hide-scrollbar scroll-smooth">
        <div className="flex gap-3 w-max">
          {requests.slice(0, 5).map((request) => {
            const Icon = getIconForCategory(request.category);
            const { bgGradient, statusColor, statusText } = getColorsForStatus(request.status);
            const timeAgo = formatDistanceToNow(new Date(request.created_at), { addSuffix: true });
            
            return (
              <div
                key={request.id}
                className={`w-64 bg-gradient-to-br ${bgGradient} backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-[0.98] cursor-pointer snap-center`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0 transform transition-transform duration-300 hover:rotate-12">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold text-lg mb-2 truncate">
                      {request.title || 'Maintenance Request'}
                    </h4>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-sm">
                        <Clock className={`h-4 w-4 ${statusColor} animate-pulse-slow`} />
                        <p className={statusColor}>{statusText}</p>
                      </div>
                      <p className="text-white/70 text-xs">
                        Reported {timeAgo}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Pagination Dots */}
        {requests.length > 1 && (
          <div className="flex justify-center gap-2 mt-3">
            {requests.slice(0, 5).map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === 0 ? 'w-6 bg-cyan-400' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentReportsCarousel;
