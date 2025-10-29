import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search,
  Phone,
  Mail,
  MapPin,
  Building2,
  Shield,
  Users,
  AlertTriangle,
  MessageSquare
} from 'lucide-react';

const DirectoryTab: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const contacts = [
    {
      id: '1',
      name: 'Dispatch Center',
      role: 'Emergency Dispatch',
      phone: '+1-800-DISPATCH',
      email: 'dispatch@propertyshield.ai',
      type: 'dispatch',
      availability: '24/7',
      priority: 'high'
    },
    {
      id: '2',
      name: 'Sarah Chen',
      role: 'Property Manager - Downtown Lofts',
      phone: '+1-555-SARAH',
      email: 'sarah.chen@downtown-lofts.com',
      type: 'property_manager',
      availability: 'Mon-Fri 9AM-6PM',
      priority: 'medium'
    },
    {
      id: '3',
      name: 'Mike Rodriguez',
      role: 'Property Manager - Sunset Gardens',
      phone: '+1-555-MIKE',
      email: 'mike.r@sunset-gardens.com',
      type: 'property_manager',
      availability: 'Mon-Fri 8AM-5PM',
      priority: 'medium'
    },
    {
      id: '4',
      name: 'Emergency Services',
      role: 'Fire/Police/Medical',
      phone: '911',
      email: null,
      type: 'emergency',
      availability: '24/7',
      priority: 'urgent'
    },
    {
      id: '5',
      name: 'PropertyShield Support',
      role: 'Technical Support',
      phone: '+1-800-SUPPORT',
      email: 'support@propertyshield.ai',
      type: 'support',
      availability: '24/7',
      priority: 'low'
    },
    {
      id: '6',
      name: 'Vendor Coordination',
      role: 'Vendor Management Team',
      phone: '+1-555-VENDORS',
      email: 'vendors@propertyshield.ai',
      type: 'coordination',
      availability: 'Mon-Fri 7AM-7PM',
      priority: 'medium'
    }
  ];

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'dispatch': return <Shield className="h-5 w-5 text-red-500" />;
      case 'property_manager': return <Building2 className="h-5 w-5 text-blue-500" />;
      case 'emergency': return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'support': return <Users className="h-5 w-5 text-green-500" />;
      case 'coordination': return <Users className="h-5 w-5 text-purple-500" />;
      default: return <Users className="h-5 w-5 text-gray-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent': return <Badge className="bg-red-600 text-white">Urgent</Badge>;
      case 'high': return <Badge className="bg-orange-500 text-white">High</Badge>;
      case 'medium': return <Badge className="bg-blue-500 text-white">Medium</Badge>;
      case 'low': return <Badge className="bg-gray-500 text-white">Low</Badge>;
      default: return null;
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const emergencyContacts = filteredContacts.filter(c => c.priority === 'urgent' || c.type === 'emergency');
  const regularContacts = filteredContacts.filter(c => c.priority !== 'urgent' && c.type !== 'emergency');

  return (
    <div className="space-y-4 pb-24">
      {/* Header & Search */}
      <div className="space-y-3">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <h2 className="text-xl font-bold text-white">Directory</h2>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white/95 backdrop-blur-sm"
          />
        </div>
      </div>

      {/* Emergency Contacts */}
      {emergencyContacts.length > 0 && (
        <div className="space-y-3">
          <div className="bg-red-100/90 backdrop-blur-sm rounded-lg p-3">
            <h3 className="text-lg font-semibold text-red-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Emergency Contacts
            </h3>
          </div>
          
          {emergencyContacts.map((contact) => (
            <Card key={contact.id} className="bg-red-50 border-l-4 border-l-red-500 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {getContactIcon(contact.type)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-black">{contact.name}</h4>
                      {getPriorityBadge(contact.priority)}
                    </div>
                    <p className="text-sm text-black mb-1">{contact.role}</p>
                    <p className="text-xs text-gray-600 mb-3">{contact.availability}</p>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => window.open(`tel:${contact.phone}`)}
                      >
                        <Phone className="h-3 w-3 mr-1" />
                        Call
                      </Button>
                      {contact.email && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => window.open(`mailto:${contact.email}`)}
                          className="text-black border-gray-300 bg-white hover:bg-gray-100"
                        >
                          <Mail className="h-3 w-3 mr-1" />
                          Email
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Regular Contacts */}
      <div className="space-y-3">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
          <h3 className="text-lg font-semibold text-white">All Contacts</h3>
        </div>
        
        {regularContacts.map((contact) => (
          <Card key={contact.id} className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                {getContactIcon(contact.type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-white">{contact.name}</h4>
                    {getPriorityBadge(contact.priority)}
                  </div>
                  <p className="text-sm text-white/70 mb-1">{contact.role}</p>
                  <p className="text-xs text-white/50 mb-3">{contact.availability}</p>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => window.open(`tel:${contact.phone}`)}
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                    {contact.email && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => window.open(`mailto:${contact.email}`)}
                        className="text-black border-white bg-white hover:bg-gray-100"
                      >
                        <Mail className="h-3 w-3 mr-1" />
                        Email
                      </Button>
                    )}
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="text-black border-white bg-white hover:bg-gray-100"
                    >
                      <MessageSquare className="h-3 w-3 mr-1" />
                      Message
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredContacts.length === 0 && (
          <Card className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50 text-white" />
              <p className="text-white/70">No contacts found</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DirectoryTab;