
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Users } from 'lucide-react';

const EmergencyContacts: React.FC = () => {
  const contacts = [
    { name: "Fire Department", phone: "911", role: "Emergency Services" },
    { name: "Property Manager", phone: "(555) 123-4567", role: "Primary Contact" },
    { name: "Facilities Team", phone: "(555) 987-6543", role: "Maintenance" }
  ];

  return (
    <Card className="bg-black/95 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Phone className="h-5 w-5 text-purple-400" />
          Emergency Contacts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {contacts.map((contact, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg">
              <div>
                <div className="font-medium text-sm text-foreground">{contact.name}</div>
                <div className="text-xs text-muted-foreground">{contact.role}</div>
              </div>
              <div className="text-sm font-mono text-gray-300">{contact.phone}</div>
            </div>
          ))}
        </div>
        
        <Button variant="outline" className="w-full text-foreground border-border bg-card hover:bg-muted">
          <Users className="h-4 w-4 mr-2" />
          Manage Contacts
        </Button>
      </CardContent>
    </Card>
  );
};

export default EmergencyContacts;
