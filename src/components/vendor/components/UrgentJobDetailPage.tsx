import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeft, 
  Bell, 
  MapPin, 
  Phone, 
  Navigation, 
  Clock,
  CheckCircle,
  Circle,
  AlertTriangle,
  Route,
  Car,
  Image,
  Video,
  VolumeX,
  FileText,
  Play,
  X
} from 'lucide-react';
import { handleNavigate, handleCall } from '@/components/field-tech/utils/navigation';
import { jobTrackingService } from '@/services/jobTrackingService';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import ETAUpdateModal from './ETAUpdateModal';

interface TenantMedia {
  photos?: string[];
  videos?: { url: string; thumbnail?: string; duration?: string }[];
  voiceNotes?: { url: string; duration?: string; title?: string }[];
  attachments?: { url: string; name: string; type: string; size?: string }[];
}

interface UrgentJob {
  id: string;
  title: string;
  description: string;
  alertType: 'urgent' | 'emergency';
  trackingNumber: string;
  propertyName: string;
  propertyAddress: string;
  propertyPhoto?: string;
  tenantPhone: string;
  coordinates?: { lat: number; lng: number };
  timeReceived: string;
  estimatedDuration: string;
  tenantMedia?: TenantMedia;
}

interface UrgentJobDetailPageProps {
  job: UrgentJob;
  onAccept: () => void;
  onDecline: () => void;
  onBack: () => void;
  onStartNavigation: () => void;
  onStartJobChecklist?: () => void;
  onStopEmergencySounds?: () => void;
  jobProgress?: {
    isAccepted: boolean;
    isEnRoute: boolean;
    hasArrived: boolean;
    trackingActive: boolean;
  };
}

const UrgentJobDetailPage: React.FC<UrgentJobDetailPageProps> = ({
  job,
  onAccept,
  onDecline,
  onBack,
  onStartNavigation,
  onStartJobChecklist,
  onStopEmergencySounds,
  jobProgress = {
    isAccepted: false,
    isEnRoute: false,
    hasArrived: false,
    trackingActive: false
  }
}) => {
  const { user } = useAuth();
  const [showETAModal, setShowETAModal] = useState(false);

  const { isAccepted, isEnRoute, hasArrived, trackingActive } = jobProgress;

  console.log('UrgentJobDetailPage render - jobProgress:', jobProgress);
  console.log('UrgentJobDetailPage render - isAccepted:', isAccepted);

  const getAlertTypeColor = (type: string) => {
    return type === 'emergency' ? 'bg-red-600' : 'bg-orange-500';
  };

  const getAlertTypeTextColor = (type: string) => {
    return type === 'emergency' ? 'text-red-600' : 'text-orange-500';
  };

  const handleAccept = async () => {
    if (!user?.id) {
      toast.error('User authentication required');
      return;
    }

    // CRITICAL: Stop all emergency sounds FIRST before any other operations
    if (onStopEmergencySounds) {
      console.log('Stopping emergency sounds from UrgentJobDetailPage');
      onStopEmergencySounds();
    }

    const success = await jobTrackingService.acceptJob(
      job.id, 
      user.id, 
      job.coordinates
    );

    if (success) {
      onAccept();
    }
  };

  const handleStartNavigation = async () => {
    if (!user?.id || !job.coordinates) {
      toast.error('Location data required for navigation');
      return;
    }

    console.log('[UrgentJobDetailPage] Starting navigation for job:', job.id);

    // Start job tracking when navigation begins
    const success = await jobTrackingService.startNavigation(
      job.id,
      user.id,
      job.coordinates
    );

    if (success) {
      console.log('[UrgentJobDetailPage] Navigation tracking successful, calling onStartNavigation');
      // Navigate to in-app navigation page instead of external app
      onStartNavigation();
      
      toast.success('Navigation started - Location tracking active');
    } else {
      console.error('[UrgentJobDetailPage] Navigation tracking failed');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-red-600 via-black to-red-900">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Badge className={`${getAlertTypeColor(job.alertType)} text-white font-bold`}>
              {job.alertType.toUpperCase()}
            </Badge>
            <span className="text-white/80 text-sm">#{job.trackingNumber}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10"
          >
            <Bell className="h-5 w-5" />
          </Button>
        </div>

        {/* Enhanced Status Timeline */}
        <div className="px-4 py-3 bg-black/10 backdrop-blur-sm border-b border-white/10">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span className="text-white/90">Requested</span>
            </div>
            <div className="flex items-center gap-2">
              {isAccepted ? (
                <CheckCircle className="h-4 w-4 text-green-400" />
              ) : (
                <Circle className="h-4 w-4 text-white/40" />
              )}
              <span className={isAccepted ? "text-white/90" : "text-white/60"}>Accepted</span>
            </div>
            <div className="flex items-center gap-2">
              {isEnRoute ? (
                <Car className="h-4 w-4 text-blue-400 animate-pulse" />
              ) : (
                <Circle className="h-4 w-4 text-white/40" />
              )}
              <span className={isEnRoute ? "text-blue-400" : "text-white/60"}>En Route</span>
            </div>
            <div className="flex items-center gap-2">
              {hasArrived ? (
                <CheckCircle className="h-4 w-4 text-green-400" />
              ) : (
                <Circle className="h-4 w-4 text-white/40" />
              )}
              <span className={hasArrived ? "text-white/90" : "text-white/60"}>Arrived</span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="h-4 w-4 text-white/40" />
              <span className="text-white/60">Complete</span>
            </div>
          </div>
          
          {/* Tracking Status Indicator */}
          {trackingActive && (
            <div className="mt-2 flex items-center justify-center gap-2 text-green-400">
              <Route className="h-3 w-3 animate-pulse" />
              <span className="text-xs">Live tracking active</span>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Property Photo */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-0">
              <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                {job.propertyPhoto ? (
                  <img 
                    src={job.propertyPhoto} 
                    alt={job.propertyName}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <MapPin className="h-8 w-8 text-white/60" />
                    </div>
                    <p className="text-white/60 text-sm">Property Photo</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Job Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-white mb-2">{job.title}</h2>
                <p className="text-white/80 text-sm leading-relaxed">{job.description}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-red-400" />
                  <div>
                    <p className="text-white font-medium">{job.propertyName}</p>
                    <p className="text-white/70 text-sm">{job.propertyAddress}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-blue-400" />
                  <div>
                    <p className="text-white font-medium">Time Received</p>
                    <p className="text-white/70 text-sm">{new Date(job.timeReceived).toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <AlertTriangle className={`h-5 w-5 ${getAlertTypeTextColor(job.alertType)}`} />
                  <div>
                    <p className="text-white font-medium">Estimated Duration</p>
                    <p className="text-white/70 text-sm">{job.estimatedDuration}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tenant Submitted Media */}
          {job.tenantMedia && (
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-4">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <Image className="h-5 w-5" />
                  Tenant Submitted Media
                </h3>
                
                <div className="space-y-4">
                  {/* Photos */}
                  {job.tenantMedia.photos && job.tenantMedia.photos.length > 0 && (
                    <div>
                      <p className="text-white/80 text-sm mb-2 font-medium">Photos ({job.tenantMedia.photos.length})</p>
                      <div className="grid grid-cols-3 gap-2">
                        {job.tenantMedia.photos.map((photo, index) => (
                          <div key={index} className="aspect-square bg-white/5 rounded-lg overflow-hidden">
                            <img 
                              src={photo} 
                              alt={`Tenant photo ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Videos */}
                  {job.tenantMedia.videos && job.tenantMedia.videos.length > 0 && (
                    <div>
                      <p className="text-white/80 text-sm mb-2 font-medium">Videos ({job.tenantMedia.videos.length})</p>
                      <div className="space-y-2">
                        {job.tenantMedia.videos.map((video, index) => (
                          <div key={index} className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
                            <Video className="h-6 w-6 text-blue-400" />
                            <div className="flex-1">
                              <p className="text-white text-sm">Video {index + 1}</p>
                              {video.duration && (
                                <p className="text-white/60 text-xs">{video.duration}</p>
                              )}
                            </div>
                            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                              <Play className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Voice Notes */}
                  {job.tenantMedia.voiceNotes && job.tenantMedia.voiceNotes.length > 0 && (
                    <div>
                      <p className="text-white/80 text-sm mb-2 font-medium">Voice Notes ({job.tenantMedia.voiceNotes.length})</p>
                      <div className="space-y-2">
                        {job.tenantMedia.voiceNotes.map((note, index) => (
                          <div key={index} className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
                            <VolumeX className="h-6 w-6 text-green-400" />
                            <div className="flex-1">
                              <p className="text-white text-sm">{note.title || `Voice Note ${index + 1}`}</p>
                              {note.duration && (
                                <p className="text-white/60 text-xs">{note.duration}</p>
                              )}
                            </div>
                            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                              <Play className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Attachments */}
                  {job.tenantMedia.attachments && job.tenantMedia.attachments.length > 0 && (
                    <div>
                      <p className="text-white/80 text-sm mb-2 font-medium">Documents ({job.tenantMedia.attachments.length})</p>
                      <div className="space-y-2">
                        {job.tenantMedia.attachments.map((attachment, index) => (
                          <div key={index} className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
                            <FileText className="h-6 w-6 text-orange-400" />
                            <div className="flex-1">
                              <p className="text-white text-sm">{attachment.name}</p>
                              {attachment.size && (
                                <p className="text-white/60 text-xs">{attachment.size}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 mb-2">
            <Button
              variant="outline"
              onClick={() => handleCall(job.tenantPhone)}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Tenant
            </Button>
            <Button
              variant="outline"
              onClick={handleStartNavigation}
              disabled={!isAccepted}
              className={`bg-white/10 border-white/20 text-white hover:bg-white/20 ${
                !isAccepted ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Navigation className="h-4 w-4 mr-2" />
              Navigate
            </Button>
          </div>

          {/* ETA Update Button - Show when accepted and en route */}
          {isAccepted && (
            <div className="mb-3">
              <Button
                variant="outline"
                onClick={() => setShowETAModal(true)}
                className="w-full bg-orange-600/20 border-orange-400/50 text-orange-100 hover:bg-orange-500/30"
              >
                <Clock className="h-4 w-4 mr-2" />
                Update ETA
              </Button>
            </div>
          )}

          {/* Action Buttons - Only show if job not accepted yet */}
          {!isAccepted && (
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={onDecline}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                Decline
              </Button>
              <Button
                onClick={handleAccept}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold"
              >
                Accept
              </Button>
            </div>
          )}

          {/* Job Actions - Show when accepted */}
          {isAccepted && hasArrived && (
            <Button
              onClick={() => {
                console.log('[UrgentJobDetailPage] Start Job button clicked');
                onStartJobChecklist?.();
              }}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              Start Job
            </Button>
          )}
        </div>
        
        {/* ETA Update Modal */}
        <ETAUpdateModal
          isOpen={showETAModal}
          onClose={() => setShowETAModal(false)}
          job={job}
          currentETA={new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          onETAUpdated={(newETA, reason) => {
            toast.success(`ETA updated to ${newETA} - ${reason}`);
            setShowETAModal(false);
          }}
        />
      </div>
    </div>
  );
};

export default UrgentJobDetailPage;