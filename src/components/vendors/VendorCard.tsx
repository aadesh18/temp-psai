
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Award, TrendingUp, Shield, Zap, Sparkles, Phone, Mail, UserPlus } from 'lucide-react';
import { Vendor } from '@/types';
import InSITE22Logo from '@/components/ui/insite22-logo';
import { useIsMobile } from '@/hooks/use-mobile';

interface VendorCardProps {
  vendor: Vendor;
}

const VendorCard: React.FC<VendorCardProps> = ({ vendor }) => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const getScoreBadgeColor = (score: number) => {
    if (score >= 90) return 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30';
    if (score >= 80) return 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg shadow-blue-500/30';
    if (score >= 70) return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg shadow-yellow-500/30';
    return 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg shadow-red-500/30';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'EXCELLENT';
    if (score >= 80) return 'GOOD';
    if (score >= 70) return 'FAIR';
    return 'NEEDS IMPROVEMENT';
  };

  const getScoreGlow = (score: number) => {
    if (score >= 90) return 'shadow-xl shadow-green-500/40 hover:shadow-green-500/60';
    if (score >= 80) return 'shadow-xl shadow-blue-500/40 hover:shadow-blue-500/60';
    if (score >= 70) return 'shadow-xl shadow-yellow-500/40 hover:shadow-yellow-500/60';
    return 'shadow-xl shadow-red-500/40 hover:shadow-red-500/60';
  };

  return (
    <div 
      className="p-3 sm:p-4 md:p-6 hover:bg-gray-800/50 cursor-pointer transition-all duration-200 hover:scale-[1.01] border border-transparent hover:border-red-500/20 mx-2 sm:mx-4 my-1 sm:my-2 rounded-xl sm:rounded-2xl touch-manipulation"
      onClick={() => navigate(`/vendors/${vendor.id}`)}
    >
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 sm:mb-6 gap-3 sm:gap-0">
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
            <h3 className="font-bold text-white text-base sm:text-lg truncate">{vendor.company}</h3>
            <div className="flex flex-wrap gap-2">
              {vendor.isPriority && (
                <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white border border-red-400/30 text-xs">
                  Priority
                </Badge>
              )}
              <Badge variant="outline" className="capitalize bg-gray-800/60 border-red-500/30 text-red-300 text-xs">
                {vendor.category.replace('_', ' ')}
              </Badge>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-xs sm:text-sm text-gray-300 truncate">
              Contact: {vendor.contact.name}
            </p>
            <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 text-xs sm:text-sm text-gray-300">
              <span className="truncate">{vendor.contact.phone}</span>
              <span className="hidden sm:inline">•</span>
              <span className="truncate">{vendor.contact.email}</span>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-400 bg-gray-800/60 px-2 sm:px-3 py-1 sm:py-2 rounded-full border border-gray-700/50 text-center sm:text-left">
          {vendor.propertyIds.length} Properties
        </div>
      </div>
      
      {/* Mobile-optimized InSITE22 Scoring Section */}
      <div className={`relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-2 border-red-500/80 rounded-xl sm:rounded-2xl p-2 sm:p-3 mb-3 sm:mb-4 backdrop-blur-sm ${getScoreGlow(vendor.performance.overallScore)} transition-all duration-500 hover:scale-[1.01] hover:border-red-400/90`}>
        {/* Animated background layers */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-orange-500/10 to-red-500/10 rounded-xl sm:rounded-2xl animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-red-400/5 to-transparent rounded-xl sm:rounded-2xl opacity-50"></div>
        
        {/* Floating sparkle effects */}
        <div className="absolute top-1 right-1 opacity-40">
          <Sparkles className="h-2 w-2 sm:h-3 sm:w-3 text-yellow-400 animate-pulse" />
        </div>
        <div className="absolute bottom-1 left-1 opacity-30">
          <Sparkles className="h-1.5 w-1.5 sm:h-2 sm:w-2 text-red-400 animate-pulse" />
        </div>
        
        {/* Mobile-optimized header */}
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2 sm:gap-0">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-red-500 via-orange-500 to-red-600 p-1.5 sm:p-2 rounded-lg sm:rounded-xl shadow-lg shadow-red-500/50 relative overflow-hidden border border-red-400/50">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              <InSITE22Logo size="sm" className="text-white relative z-10" />
              <Zap className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 sm:h-2 sm:w-2 text-yellow-300 animate-bounce" />
              <Shield className="absolute -bottom-0.5 -left-0.5 h-1.5 w-1.5 sm:h-2 sm:w-2 text-blue-300 animate-pulse" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1 sm:gap-2 mb-1">
                <span className="text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent truncate">
                  AI Performance Intelligence
                </span>
              </div>
              <p className="text-xs text-gray-200 font-bold tracking-wide truncate">QUALITY • RELIABILITY • EXCELLENCE</p>
            </div>
          </div>
        </div>
        
        {/* Mobile-optimized score display */}
        <div className="text-center mb-2">
          <div className="mb-2">
            <div className={`inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl font-black ${getScoreBadgeColor(vendor.performance.overallScore)} transform hover:scale-105 transition-all duration-300 border border-white/20`}>
              <Award className="h-3 w-3 sm:h-4 sm:w-4 animate-pulse" />
              <div className="flex items-baseline gap-1">
                <span className="text-lg sm:text-2xl font-black tracking-tight">{vendor.performance.overallScore}</span>
                <span className="text-sm sm:text-lg font-bold opacity-90">/100</span>
              </div>
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 animate-bounce" />
            </div>
          </div>
          <div className="mb-2">
            <Badge className={`text-xs sm:text-sm font-black px-2 sm:px-3 py-1 ${getScoreBadgeColor(vendor.performance.overallScore)} border-0 shadow-lg tracking-wider`}>
              {getScoreLabel(vendor.performance.overallScore)}
            </Badge>
          </div>
          <div className="text-xs sm:text-sm text-gray-300 font-semibold">
            InSITE22™ Performance Score
          </div>
        </div>
        
        {/* Mobile-optimized performance indicators */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-2 border-t-2 border-red-500/40 gap-2 sm:gap-0">
          <div className="flex items-center gap-1 justify-center sm:justify-start">
            <TrendingUp className="h-3 w-3 text-green-400 animate-bounce" />
            <span className="text-xs font-bold text-green-400">Performance Trending Up</span>
          </div>
          <div className="text-xs text-gray-200 font-bold bg-gray-800/80 px-2 py-1 rounded-lg border border-red-500/40 text-center">
            <span className="font-black text-white text-sm">{vendor.performance.totalJobs}</span> Completed Jobs
          </div>
        </div>
      </div>

      {/* Mobile-optimized action buttons */}
      <div className="flex flex-col sm:flex-row justify-end mt-3 sm:mt-4 space-y-2 sm:space-y-0 sm:space-x-2 gap-2 sm:gap-0">
        <Button
          variant="outline"
          size={isMobile ? "sm" : "sm"}
          className="bg-gray-800/60 border-red-500/30 text-white hover:bg-red-500/10 hover:border-red-400/50 transition-all duration-200 rounded-lg sm:rounded-xl flex-1 sm:flex-none"
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = `tel:${vendor.contact.phone}`;
          }}
        >
          <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
          Call
        </Button>
        <Button
          variant="outline"
          size={isMobile ? "sm" : "sm"}
          className="bg-gray-800/60 border-red-500/30 text-white hover:bg-red-500/10 hover:border-red-400/50 transition-all duration-200 rounded-lg sm:rounded-xl flex-1 sm:flex-none"
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = `mailto:${vendor.contact.email}`;
          }}
        >
          <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
          Email
        </Button>
        <Button
          variant="outline"
          size={isMobile ? "sm" : "sm"}
          className="bg-gray-800/60 border-red-500/30 text-white hover:bg-red-500/10 hover:border-red-400/50 transition-all duration-200 rounded-lg sm:rounded-xl flex-1 sm:flex-none"
          onClick={(e) => {
            e.stopPropagation();
            console.log('Assign assignment to vendor:', vendor.id);
          }}
        >
          <UserPlus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
          {isMobile ? 'Assign' : 'Assign Assignment'}
        </Button>
      </div>
    </div>
  );
};

export default VendorCard;
