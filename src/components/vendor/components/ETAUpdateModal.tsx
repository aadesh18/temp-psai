import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Clock, 
  Users, 
  MessageSquare, 
  Phone, 
  Mail, 
  Send, 
  AlertTriangle,
  Calendar,
  MapPin,
  Loader2,
  CheckCircle,
  X
} from 'lucide-react';
import { toast } from 'sonner';
import { etaUpdateService } from '@/services/etaUpdateService';
import { useAuth } from '@/context/AuthContext';

interface Stakeholder {
  id: string;
  name: string;
  role: 'tenant' | 'property_manager' | 'dispatch' | 'next_customer' | 'vendor_coordinator';
  email?: string;
  phone?: string;
  preferredChannel: 'sms' | 'email' | 'push' | 'phone';
  impactLevel: 'high' | 'medium' | 'low';
}

interface ScheduleImpact {
  affectedJobs: number;
  totalDelayMinutes: number;
  suggestedActions: string[];
  canAutoReschedule: boolean;
}

interface ETAUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: any;
  currentETA: string;
  onETAUpdated: (newETA: string, reason: string) => void;
}

const DELAY_REASONS = [
  { value: 'traffic', label: 'Heavy Traffic', severity: 'low' },
  { value: 'previous_job_delay', label: 'Previous Job Running Late', severity: 'medium' },
  { value: 'parts_needed', label: 'Additional Parts Needed', severity: 'high' },
  { value: 'equipment_issue', label: 'Equipment Malfunction', severity: 'high' },
  { value: 'emergency_call', label: 'Emergency Call Priority', severity: 'medium' },
  { value: 'weather', label: 'Weather Conditions', severity: 'medium' },
  { value: 'property_access', label: 'Property Access Issues', severity: 'medium' },
  { value: 'complex_issue', label: 'More Complex Than Expected', severity: 'high' },
  { value: 'other', label: 'Other (Please Specify)', severity: 'low' }
];

const NOTIFICATION_CHANNELS = [
  { id: 'sms', label: 'SMS', icon: MessageSquare },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'push', label: 'Push Notification', icon: Send },
  { id: 'phone', label: 'Phone Call', icon: Phone }
];

const ETAUpdateModal: React.FC<ETAUpdateModalProps> = ({
  isOpen,
  onClose,
  job,
  currentETA,
  onETAUpdated
}) => {
  const { user } = useAuth();
  const [delayReason, setDelayReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [newETA, setNewETA] = useState('');
  const [delayMinutes, setDelayMinutes] = useState(15);
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['sms', 'push']);
  const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
  const [scheduleImpact, setScheduleImpact] = useState<ScheduleImpact | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [includeApology, setIncludeApology] = useState(true);
  const [offerCompensation, setOfferCompensation] = useState(false);

  useEffect(() => {
    if (isOpen && job) {
      loadStakeholders();
      calculateNewETA();
    }
  }, [isOpen, job, delayMinutes]);

  useEffect(() => {
    if (delayReason && delayMinutes > 0) {
      analyzeScheduleImpact();
      generateMessage();
    }
  }, [delayReason, delayMinutes, customReason, includeApology, offerCompensation]);

  const loadStakeholders = async () => {
    try {
      const stakeholderData = await etaUpdateService.getStakeholders(job.id);
      setStakeholders(stakeholderData);
    } catch (error) {
      console.error('Error loading stakeholders:', error);
      toast.error('Failed to load stakeholders');
    }
  };

  const calculateNewETA = () => {
    const currentTime = new Date();
    const newETATime = new Date(currentTime.getTime() + delayMinutes * 60000);
    setNewETA(newETATime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const analyzeScheduleImpact = async () => {
    if (!user?.id) return;
    
    setIsAnalyzing(true);
    try {
      const impact = await etaUpdateService.analyzeScheduleImpact(user.id, delayMinutes);
      setScheduleImpact(impact);
    } catch (error) {
      console.error('Error analyzing schedule impact:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateMessage = async () => {
    try {
      const reasonText = delayReason === 'other' ? customReason : 
        DELAY_REASONS.find(r => r.value === delayReason)?.label || '';
      
      const message = await etaUpdateService.generateMessage({
        jobTitle: job.title,
        propertyName: job.propertyName,
        delayReason: reasonText,
        newETA,
        delayMinutes,
        includeApology,
        offerCompensation,
        customerName: job.tenantName || 'Valued Customer'
      });
      
      setGeneratedMessage(message);
    } catch (error) {
      console.error('Error generating message:', error);
      setGeneratedMessage(`Hi! We're running about ${delayMinutes} minutes behind due to ${delayReason === 'other' ? customReason : DELAY_REASONS.find(r => r.value === delayReason)?.label}. New arrival time: ${newETA}. Thank you for your patience!`);
    }
  };

  const handleChannelToggle = (channelId: string) => {
    setSelectedChannels(prev => 
      prev.includes(channelId) 
        ? prev.filter(id => id !== channelId)
        : [...prev, channelId]
    );
  };

  const getReasonSeverity = () => {
    const reason = DELAY_REASONS.find(r => r.value === delayReason);
    return reason?.severity || 'low';
  };

  const getImpactColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleSendUpdate = async () => {
    if (!delayReason || (delayReason === 'other' && !customReason.trim())) {
      toast.error('Please select a delay reason');
      return;
    }

    if (selectedChannels.length === 0) {
      toast.error('Please select at least one notification channel');
      return;
    }

    if (!user?.id) {
      toast.error('User authentication required');
      return;
    }

    setIsLoading(true);
    try {
      const updateData = {
        jobId: job.id,
        technicianId: user.id,
        delayReason: delayReason === 'other' ? customReason : delayReason,
        delayMinutes,
        newETA,
        message: generatedMessage,
        stakeholders: stakeholders.map(s => ({ ...s, notifyVia: selectedChannels })),
        scheduleImpact,
        metadata: {
          includeApology,
          offerCompensation,
          severity: getReasonSeverity()
        }
      };

      await etaUpdateService.sendETAUpdate(updateData);
      
      toast.success('ETA update sent to all stakeholders!');
      onETAUpdated(newETA, delayReason === 'other' ? customReason : delayReason);
      onClose();
    } catch (error) {
      console.error('Error sending ETA update:', error);
      toast.error('Failed to send ETA update');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setDelayReason('');
    setCustomReason('');
    setDelayMinutes(15);
    setSelectedChannels(['sms', 'push']);
    setGeneratedMessage('');
    setIncludeApology(true);
    setOfferCompensation(false);
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-orange-500" />
            Update ETA - {job?.propertyName}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Update Details */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Delay Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="reason">Reason for Delay</Label>
                  <Select value={delayReason} onValueChange={setDelayReason}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason..." />
                    </SelectTrigger>
                    <SelectContent>
                      {DELAY_REASONS.map(reason => (
                        <SelectItem key={reason.value} value={reason.value}>
                          <div className="flex items-center justify-between w-full">
                            <span>{reason.label}</span>
                            <Badge variant="outline" className={`ml-2 ${getImpactColor(reason.severity)}`}>
                              {reason.severity}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {delayReason === 'other' && (
                  <div>
                    <Label htmlFor="custom-reason">Custom Reason</Label>
                    <Textarea
                      id="custom-reason"
                      placeholder="Please explain the reason for delay..."
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="delay-minutes">Delay Duration (minutes)</Label>
                  <div className="flex items-center gap-3 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDelayMinutes(Math.max(5, delayMinutes - 5))}
                    >
                      -5
                    </Button>
                    <Input
                      id="delay-minutes"
                      type="number"
                      value={delayMinutes}
                      onChange={(e) => setDelayMinutes(Math.max(1, parseInt(e.target.value) || 0))}
                      className="w-20 text-center"
                      min="1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDelayMinutes(delayMinutes + 5)}
                    >
                      +5
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    New ETA: <span className="font-semibold text-orange-600">{newETA}</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Message Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="include-apology"
                    checked={includeApology}
                    onCheckedChange={(checked) => setIncludeApology(checked === true)}
                  />
                  <Label htmlFor="include-apology">Include apology</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="offer-compensation"
                    checked={offerCompensation}
                    onCheckedChange={(checked) => setOfferCompensation(checked === true)}
                  />
                  <Label htmlFor="offer-compensation">Offer service credit/discount</Label>
                </div>

                <div>
                  <Label>Generated Message Preview</Label>
                  <Textarea
                    value={generatedMessage}
                    onChange={(e) => setGeneratedMessage(e.target.value)}
                    className="min-h-[100px] mt-2"
                    placeholder="Message will be generated automatically..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Stakeholders & Impact */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Stakeholders ({stakeholders.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[200px] overflow-y-auto">
                  {stakeholders.map(stakeholder => (
                    <div key={stakeholder.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{stakeholder.name}</p>
                        <p className="text-sm text-muted-foreground capitalize">{stakeholder.role.replace('_', ' ')}</p>
                      </div>
                      <Badge className={getImpactColor(stakeholder.impactLevel)}>
                        {stakeholder.impactLevel} impact
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Notification Channels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {NOTIFICATION_CHANNELS.map(channel => {
                    const Icon = channel.icon;
                    const isSelected = selectedChannels.includes(channel.id);
                    return (
                      <Button
                        key={channel.id}
                        variant={isSelected ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleChannelToggle(channel.id)}
                        className="justify-start"
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        {channel.label}
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {scheduleImpact && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Schedule Impact
                    {isAnalyzing && <Loader2 className="h-4 w-4 animate-spin" />}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <p className="text-2xl font-bold text-orange-600">{scheduleImpact.affectedJobs}</p>
                      <p className="text-sm text-muted-foreground">Affected Jobs</p>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <p className="text-2xl font-bold text-red-600">{scheduleImpact.totalDelayMinutes}m</p>
                      <p className="text-sm text-muted-foreground">Total Delay</p>
                    </div>
                  </div>
                  
                  {scheduleImpact.suggestedActions.length > 0 && (
                    <div>
                      <p className="font-medium mb-2">Suggested Actions:</p>
                      <ul className="text-sm space-y-1">
                        {scheduleImpact.suggestedActions.map((action, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={resetForm}>
              Reset
            </Button>
            <Button 
              onClick={handleSendUpdate}
              disabled={isLoading || !delayReason || (delayReason === 'other' && !customReason.trim())}
              className="bg-orange-600 hover:bg-orange-700"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send ETA Update
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ETAUpdateModal;