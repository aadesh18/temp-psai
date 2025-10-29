import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import { 
  User, 
  Building, 
  Phone, 
  Mail,
  Bell,
  Shield,
  Settings,
  LogOut
} from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

interface TenantProfile {
  id: string;
  user_id: string;
  unit_number: string;
  lease_start_date: string;
  lease_end_date: string;
  emergency_contacts: any[];
  preferences: any;
  property?: {
    name: string;
    address: string;
  };
  pm_company?: {
    company_name: string;
  };
}

interface TenantProfileTabProps {
  tenantProfile: TenantProfile;
  onProfileUpdate: () => void;
}

const TenantProfileTab: React.FC<TenantProfileTabProps> = ({ 
  tenantProfile, 
  onProfileUpdate 
}) => {
  const navigate = useNavigate();
  const [editingEmergencyContact, setEditingEmergencyContact] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');
  
  // Notification preferences
  const [emailNotifications, setEmailNotifications] = useState(
    tenantProfile.preferences?.email_notifications !== false
  );
  const [smsNotifications, setSmsNotifications] = useState(
    tenantProfile.preferences?.sms_notifications !== false
  );
  const [pushNotifications, setPushNotifications] = useState(
    tenantProfile.preferences?.push_notifications !== false
  );

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/tenant-auth');
  };

  const handleUpdatePreferences = async () => {
    try {
      const updatedPreferences = {
        ...tenantProfile.preferences,
        email_notifications: emailNotifications,
        sms_notifications: smsNotifications,
        push_notifications: pushNotifications,
      };

      const { error } = await supabase
        .from('tenant_profiles')
        .update({ 
          preferences: updatedPreferences 
        })
        .eq('id', tenantProfile.id);

      if (error) throw error;

      toast.success('Preferences updated successfully');
      onProfileUpdate();
    } catch (error) {
      console.error('Error updating preferences:', error);
      toast.error('Failed to update preferences');
    }
  };

  const handleAddEmergencyContact = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newContactName.trim() || !newContactPhone.trim()) {
      toast.error('Please fill in name and phone number');
      return;
    }

    try {
      const updatedContacts = [
        ...(tenantProfile.emergency_contacts || []),
        {
          name: newContactName.trim(),
          phone: newContactPhone.trim(),
          relation: newContactRelation.trim() || 'Emergency Contact',
          id: Date.now().toString()
        }
      ];

      const { error } = await supabase
        .from('tenant_profiles')
        .update({ 
          emergency_contacts: updatedContacts 
        })
        .eq('id', tenantProfile.id);

      if (error) throw error;

      toast.success('Emergency contact added successfully');
      setNewContactName('');
      setNewContactPhone('');
      setNewContactRelation('');
      setEditingEmergencyContact(false);
      onProfileUpdate();
    } catch (error) {
      console.error('Error adding emergency contact:', error);
      toast.error('Failed to add emergency contact');
    }
  };

  const handleRemoveEmergencyContact = async (contactId: string) => {
    try {
      const updatedContacts = (tenantProfile.emergency_contacts || [])
        .filter((contact: any) => contact.id !== contactId);

      const { error } = await supabase
        .from('tenant_profiles')
        .update({ 
          emergency_contacts: updatedContacts 
        })
        .eq('id', tenantProfile.id);

      if (error) throw error;

      toast.success('Emergency contact removed');
      onProfileUpdate();
    } catch (error) {
      console.error('Error removing emergency contact:', error);
      toast.error('Failed to remove emergency contact');
    }
  };

  return (
    <div className="space-y-4 py-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Profile & Settings</h2>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleSignOut}
          className="gap-2"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>

      {/* Property Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            Property Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground">PROPERTY</Label>
              <p className="font-medium">{tenantProfile.property?.name || 'Your Property'}</p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">UNIT</Label>
              <p className="font-medium">{tenantProfile.unit_number}</p>
            </div>
          </div>
          
          <div>
            <Label className="text-xs text-muted-foreground">ADDRESS</Label>
            <p className="font-medium">{tenantProfile.property?.address || 'Not available'}</p>
          </div>
          
          <div>
            <Label className="text-xs text-muted-foreground">MANAGED BY</Label>
            <p className="font-medium">{tenantProfile.pm_company?.company_name || 'Property Management'}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground">LEASE START</Label>
              <p className="font-medium">
                {new Date(tenantProfile.lease_start_date).toLocaleDateString()}
              </p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">LEASE END</Label>
              <p className="font-medium">
                {new Date(tenantProfile.lease_end_date).toLocaleDateString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Emergency Contacts
            </CardTitle>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setEditingEmergencyContact(true)}
            >
              Add Contact
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {editingEmergencyContact && (
            <form onSubmit={handleAddEmergencyContact} className="space-y-3 p-3 border rounded-lg">
              <Input
                placeholder="Contact Name"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                required
              />
              <Input
                placeholder="Phone Number"
                value={newContactPhone}
                onChange={(e) => setNewContactPhone(e.target.value)}
                type="tel"
                required
              />
              <Input
                placeholder="Relationship (optional)"
                value={newContactRelation}
                onChange={(e) => setNewContactRelation(e.target.value)}
              />
              <div className="flex gap-2">
                <Button type="submit" size="sm" className="flex-1">
                  Add Contact
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  onClick={() => setEditingEmergencyContact(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {(!tenantProfile.emergency_contacts || tenantProfile.emergency_contacts.length === 0) ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No emergency contacts added yet.
            </p>
          ) : (
            tenantProfile.emergency_contacts.map((contact: any) => (
              <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.phone}</p>
                  {contact.relation && (
                    <p className="text-xs text-muted-foreground">{contact.relation}</p>
                  )}
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleRemoveEmergencyContact(contact.id)}
                >
                  Remove
                </Button>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Email Notifications</span>
            </div>
            <Switch
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">SMS Notifications</span>
            </div>
            <Switch
              checked={smsNotifications}
              onCheckedChange={setSmsNotifications}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Push Notifications</span>
            </div>
            <Switch
              checked={pushNotifications}
              onCheckedChange={setPushNotifications}
            />
          </div>

          <Button onClick={handleUpdatePreferences} className="w-full">
            Save Preferences
          </Button>
        </CardContent>
      </Card>

      {/* Security & Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security & Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm text-muted-foreground">
            <p>Your data is protected and secure. We follow industry best practices to ensure your privacy.</p>
          </div>
          
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start gap-2">
              <Settings className="h-4 w-4" />
              Change Password
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              <User className="h-4 w-4" />
              Privacy Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TenantProfileTab;