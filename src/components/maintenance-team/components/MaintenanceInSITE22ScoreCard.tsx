import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Award,
  Star,
  Target,
  Users,
  RefreshCw,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  Wrench
} from 'lucide-react';

interface MaintenanceInSITE22ScoreCardProps {
  score: {
    overall_score: number;
    trend_direction: 'improving' | 'declining' | 'stable';
    customer_satisfaction_score: number;
    attendance_rate_score: number;
    response_time_score: number;
    jobs_completed_count: number;
    customer_ratings_count: number;
    first_time_fix_rate_score: number;
  } | null;
  loading?: boolean;
  syncing?: boolean;
  lastSyncStatus?: string | null;
  onSync?: () => void;
  onRefresh?: () => void;
}

const MaintenanceInSITE22ScoreCard: React.FC<MaintenanceInSITE22ScoreCardProps> = ({ 
  score, 
  loading, 
  syncing = false, 
  lastSyncStatus, 
  onSync, 
  onRefresh 
}) => {
  if (loading) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="animate-pulse">
              <div className="h-4 w-24 bg-white/20 rounded mb-2"></div>
              <div className="h-6 w-16 bg-white/20 rounded"></div>
            </div>
            <div className="animate-pulse">
              <div className="h-8 w-8 bg-white/20 rounded-full"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!score) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/70 text-sm">InSITE22 Performance Score</p>
              <p className="text-lg font-bold">--</p>
            </div>
            <Award className="h-6 w-6 text-white/50" />
          </div>
        </CardContent>
      </Card>
    );
  }

  const getTrendIcon = () => {
    switch (score.trend_direction) {
      case 'improving':
        return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'declining':
        return <TrendingDown className="h-4 w-4 text-red-400" />;
      default:
        return <Minus className="h-4 w-4 text-yellow-400" />;
    }
  };

  const getTrendColor = () => {
    switch (score.trend_direction) {
      case 'improving':
        return 'text-green-400';
      case 'declining':
        return 'text-red-400';
      default:
        return 'text-yellow-400';
    }
  };

  const getScoreColor = () => {
    if (score.overall_score >= 9) return 'text-green-400';
    if (score.overall_score >= 8) return 'text-blue-400';
    if (score.overall_score >= 7) return 'text-yellow-400';
    if (score.overall_score >= 6) return 'text-orange-400';
    return 'text-red-400';
  };

  const getPerformanceBadge = () => {
    if (score.overall_score >= 9) return { text: 'OUTSTANDING', color: 'bg-green-600' };
    if (score.overall_score >= 8) return { text: 'EXCELLENT', color: 'bg-blue-600' };
    if (score.overall_score >= 7) return { text: 'GOOD', color: 'bg-yellow-600' };
    if (score.overall_score >= 6) return { text: 'SATISFACTORY', color: 'bg-orange-600' };
    return { text: 'NEEDS IMPROVEMENT', color: 'bg-red-600' };
  };

  const badge = getPerformanceBadge();

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:border-white/40 transition-all">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-400" />
            <span className="text-white/70 text-sm font-medium">InSITE22 Performance Score</span>
          </div>
          <div className="flex items-center gap-1">
            {getTrendIcon()}
            <Badge className={`${badge.color} text-white text-xs px-2 py-1`}>
              {badge.text}
            </Badge>
          </div>
        </div>
        
        {/* Main Score */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline gap-1">
            <span className={`text-3xl font-bold ${getScoreColor()}`}>
              {score.overall_score.toFixed(1)}
            </span>
            <span className="text-white/50 text-sm">/10</span>
          </div>
          <div className={`text-sm font-medium ${getTrendColor()}`}>
            {score.trend_direction.charAt(0).toUpperCase() + score.trend_direction.slice(1)}
          </div>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          <div className="flex flex-col items-center text-center">
            <Star className="h-4 w-4 text-yellow-400 mb-1" />
            <span className="text-xs text-white/70">Satisfaction</span>
            <span className="text-sm font-semibold text-white">
              {score.customer_satisfaction_score.toFixed(1)}
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Target className="h-4 w-4 text-blue-400 mb-1" />
            <span className="text-xs text-white/70">Attendance</span>
            <span className="text-sm font-semibold text-white">
              {score.attendance_rate_score.toFixed(1)}
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Clock className="h-4 w-4 text-purple-400 mb-1" />
            <span className="text-xs text-white/70">Response</span>
            <span className="text-sm font-semibold text-white">
              {score.response_time_score.toFixed(1)}
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Wrench className="h-4 w-4 text-green-400 mb-1" />
            <span className="text-xs text-white/70">Fix Rate</span>
            <span className="text-sm font-semibold text-white">
              {score.first_time_fix_rate_score.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Jobs & Ratings Summary */}
        <div className="flex items-center justify-between mb-3 py-2 px-3 bg-white/5 rounded-lg">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-white/80">
              {score.jobs_completed_count} jobs completed
            </span>
          </div>
          <div className="text-sm text-white/80">
            {score.customer_ratings_count} customer ratings
          </div>
        </div>

        {/* Sync Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="flex items-center gap-2">
            {lastSyncStatus && (
              <div className="flex items-center gap-1 text-xs">
                {lastSyncStatus.includes('Failed') ? (
                  <AlertCircle className="h-3 w-3 text-red-400" />
                ) : (
                  <CheckCircle className="h-3 w-3 text-green-400" />
                )}
                <span className="text-white/60">{lastSyncStatus}</span>
              </div>
            )}
          </div>
          <div className="flex gap-1">
            {onRefresh && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onRefresh}
                disabled={loading || syncing}
                className="h-6 w-6 p-0 text-white/70 hover:text-white hover:bg-white/10"
              >
                <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
              </Button>
            )}
            {onSync && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onSync}
                disabled={loading || syncing}
                className="h-6 w-6 p-0 text-white/70 hover:text-white hover:bg-white/10"
              >
                <Send className={`h-3 w-3 ${syncing ? 'animate-pulse' : ''}`} />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MaintenanceInSITE22ScoreCard;