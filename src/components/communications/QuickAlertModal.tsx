import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { LanguageSelector, SUPPORTED_LANGUAGES } from '@/components/ui/language-selector';
import MultiLanguagePreview from './MultiLanguagePreview';
import { AlertTriangle, Send, Users, Building, MessageCircle, Mail, Smartphone, Bell, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAlertTranslations } from '@/hooks/useAlertTranslations';
import { User, AlertType, LanguageCode } from '@/types';
import { properties } from '@/data/mock-data';

interface QuickAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
}

type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';
type DeliveryChannel = 'sms' | 'email' | 'push' | 'portal';
type RecipientGroup = 'all_residents' | 'staff_only' | 'emergency_contacts' | 'custom';

const QuickAlertModal: React.FC<QuickAlertModalProps> = ({
  isOpen,
  onClose,
  currentUser
}) => {
  const { toast } = useToast();
  const { getTranslation } = useAlertTranslations();
  
  const [alertType, setAlertType] = useState<AlertType>('fire');
  const [severity, setSeverity] = useState<AlertSeverity>('high');
  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);
  const [recipientGroup, setRecipientGroup] = useState<RecipientGroup>('all_residents');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [channels, setChannels] = useState<DeliveryChannel[]>(['sms', 'push', 'portal']);
  const [isLoading, setIsLoading] = useState(false);
  const [useMultiLanguage, setUseMultiLanguage] = useState(true);
  const [selectedLanguages, setSelectedLanguages] = useState<LanguageCode[]>(['en', 'es']);

  // Auto-populate message when alert type changes
  React.useEffect(() => {
    const englishTranslation = getTranslation(alertType, 'en');
    if (englishTranslation) {
      setTitle(englishTranslation.title);
      setMessage(englishTranslation.message);
    }
  }, [alertType, getTranslation]);

  const handlePropertyToggle = (propertyId: string, checked: boolean) => {
    if (checked) {
      setSelectedProperties([...selectedProperties, propertyId]);
    } else {
      setSelectedProperties(selectedProperties.filter(id => id !== propertyId));
    }
  };

  const handleChannelToggle = (channel: DeliveryChannel, checked: boolean) => {
    if (checked) {
      setChannels([...channels, channel]);
    } else {
      setChannels(channels.filter(c => c !== channel));
    }
  };

  const handleLanguageToggle = (langCode: LanguageCode, checked: boolean) => {
    if (checked) {
      setSelectedLanguages([...selectedLanguages, langCode]);
    } else {
      setSelectedLanguages(selectedLanguages.filter(l => l !== langCode));
    }
  };

  const getEstimatedRecipients = () => {
    const selectedProps = properties.filter(p => selectedProperties.includes(p.id));
    let count = 0;
    
    selectedProps.forEach(prop => {
      const estimatedTenants = prop.units || 10;
      
      switch (recipientGroup) {
        case 'all_residents':
          count += estimatedTenants;
          break;
        case 'staff_only':
          count += 3;
          break;
        case 'emergency_contacts':
          count += 2;
          break;
        case 'custom':
          count += Math.floor(estimatedTenants * 0.5);
          break;
      }
    });
    
    return count;
  };

  const getSeverityColor = (severity: AlertSeverity) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  const getAlertTypeIcon = (type: AlertType) => {
    const iconMap = {
      fire: '🔥',
      flood: '🌊',
      power: '⚡',
      weather: '🌪️',
      security: '🔒',
      drill: '📋',
      maintenance: '🔧',
      vendor: '👷',
      insurance: '🛡️',
      other: '⚠️'
    };
    return iconMap[type] || '⚠️';
  };

  const handleSend = async () => {
    if (!title.trim() || !message.trim() || selectedProperties.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields and select at least one property.",
        variant: "destructive",
      });
      return;
    }

    if (channels.length === 0) {
      toast({
        title: "No Delivery Channels",
        description: "Please select at least one delivery channel.",
        variant: "destructive",
      });
      return;
    }

    if (useMultiLanguage && selectedLanguages.length === 0) {
      toast({
        title: "No Languages Selected",
        description: "Please select at least one language for the alert.",
        variant: "destructive",
      });
      return;
    }

    if (severity === 'critical') {
      const confirmed = window.confirm(
        `⚠️ CRITICAL ALERT CONFIRMATION\n\nYou are about to send a CRITICAL emergency alert to ${getEstimatedRecipients()} recipients${useMultiLanguage ? ` in ${selectedLanguages.length} language(s)` : ''}.\n\nThis action cannot be undone. Are you sure you want to proceed?`
      );
      if (!confirmed) return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast({
        title: "Emergency Alert Sent Successfully",
        description: `Alert sent to ${getEstimatedRecipients()} recipients across ${selectedProperties.length} properties${useMultiLanguage ? ` in ${selectedLanguages.length} language(s)` : ''}.`,
      });

      // Reset form
      setAlertType('fire');
      setSeverity('high');
      setSelectedProperties([]);
      setRecipientGroup('all_residents');
      setTitle('');
      setMessage('');
      setChannels(['sms', 'push', 'portal']);
      setUseMultiLanguage(true);
      setSelectedLanguages(['en', 'es']);
      onClose();
    } catch (error) {
      toast({
        title: "Failed to Send Alert",
        description: "There was an error sending the emergency alert. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Emergency Mass Alert
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Form */}
          <div className="space-y-6">
            {/* Alert Type & Severity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Alert Type *</Label>
                <Select value={alertType} onValueChange={(value: AlertType) => setAlertType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(['fire', 'flood', 'power', 'weather', 'security', 'drill', 'maintenance', 'vendor', 'insurance', 'other'] as AlertType[]).map((type) => (
                      <SelectItem key={type} value={type}>
                        <div className="flex items-center gap-2">
                          <span>{getAlertTypeIcon(type)}</span>
                          <span className="capitalize">{type.replace('_', ' ')}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Severity Level *</Label>
                <Select value={severity} onValueChange={(value: AlertSeverity) => setSeverity(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
                <Badge className={getSeverityColor(severity)} variant="secondary">
                  {severity.toUpperCase()}
                </Badge>
              </div>
            </div>

            {/* Properties Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Select Properties *</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-32 overflow-y-auto border rounded-md p-3">
                {properties.slice(0, 8).map((property) => (
                  <div key={property.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={property.id}
                      checked={selectedProperties.includes(property.id)}
                      onCheckedChange={(checked) => handlePropertyToggle(property.id, checked as boolean)}
                    />
                    <Label htmlFor={property.id} className="text-sm truncate">
                      {property.name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Recipient Groups */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Target Recipients</Label>
              <RadioGroup value={recipientGroup} onValueChange={(value: RecipientGroup) => setRecipientGroup(value)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="all_residents" id="all_residents" />
                  <Label htmlFor="all_residents">All Residents & Staff</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="staff_only" id="staff_only" />
                  <Label htmlFor="staff_only">Staff Only</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="emergency_contacts" id="emergency_contacts" />
                  <Label htmlFor="emergency_contacts">Emergency Contacts</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="custom" id="custom" />
                  <Label htmlFor="custom">Custom Selection</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Multi-Language Options */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="useMultiLanguage"
                  checked={useMultiLanguage}
                  onCheckedChange={(checked) => setUseMultiLanguage(checked as boolean)}
                />
                <Label htmlFor="useMultiLanguage" className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Send in multiple languages
                </Label>
              </div>
              
              {useMultiLanguage && (
                <div className="ml-6 space-y-2">
                  <Label className="text-sm font-medium">Select Languages</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(SUPPORTED_LANGUAGES).map(([code, lang]) => (
                      <div key={code} className="flex items-center space-x-2">
                        <Checkbox
                          id={`lang-${code}`}
                          checked={selectedLanguages.includes(code as LanguageCode)}
                          onCheckedChange={(checked) => handleLanguageToggle(code as LanguageCode, checked as boolean)}
                        />
                        <Label htmlFor={`lang-${code}`} className="text-sm flex items-center gap-1">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Alert Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">Alert Title *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter alert title..."
              />
            </div>

            {/* Alert Message */}
            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-medium">Alert Message *</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter your emergency alert message..."
                className="min-h-[100px] resize-none"
              />
              <div className="text-xs text-gray-500 text-right">
                {message.length} characters
              </div>
            </div>

            {/* Delivery Channels */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Delivery Channels</Label>
              <div className="grid grid-cols-2 gap-3">
                {([
                  { key: 'sms', label: 'SMS Text', icon: Smartphone },
                  { key: 'email', label: 'Email', icon: Mail },
                  { key: 'push', label: 'Push Notification', icon: Bell },
                  { key: 'portal', label: 'Portal Alert', icon: MessageCircle }
                ] as const).map(({ key, label, icon: Icon }) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      id={key}
                      checked={channels.includes(key)}
                      onCheckedChange={(checked) => handleChannelToggle(key, checked as boolean)}
                    />
                    <Icon className="h-4 w-4" />
                    <Label htmlFor={key} className="text-sm">
                      {label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="space-y-4">
            <div className="bg-red-600 text-white p-4 rounded-lg">
              <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <Users className="h-4 w-4" />
                Delivery Preview
              </h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Properties:</span>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">{selectedProperties.length}</Badge>
                </div>
                
                <div className="flex justify-between">
                  <span>Est. Recipients:</span>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">{getEstimatedRecipients()}</Badge>
                </div>
                
                <div className="flex justify-between">
                  <span>Channels:</span>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">{channels.length}</Badge>
                </div>

                {useMultiLanguage && (
                  <div className="flex justify-between">
                    <span>Languages:</span>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">{selectedLanguages.length}</Badge>
                  </div>
                )}
                
                <div className="pt-2 border-t border-white/30">
                  <span className="text-xs text-white/80">Selected Channels:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {channels.map(channel => (
                      <Badge key={channel} variant="outline" className="text-xs bg-white/10 text-white border-white/30">
                        {channel.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {useMultiLanguage && selectedLanguages.length > 0 && (
              <MultiLanguagePreview
                alertType={alertType}
                customTitle={title}
                customMessage={message}
                selectedLanguages={selectedLanguages}
              />
            )}

            {severity === 'critical' && (
              <div className="bg-red-50 border border-red-200 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-red-700 text-sm font-medium mb-1">
                  <AlertTriangle className="h-4 w-4" />
                  Critical Alert Warning
                </div>
                <p className="text-xs text-red-600">
                  This critical alert will require additional confirmation before sending.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSend} 
            disabled={isLoading}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Sending Alert...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Emergency Alert
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuickAlertModal;
