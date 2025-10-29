import React from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Phone, Mail, Clock, MapPin, Star, ExternalLink } from 'lucide-react';
import { DirectoryContact } from '@/data/directory-contacts';

interface DirectoryContactCardProps {
  contact: DirectoryContact;
  onCall?: (phone: string) => void;
  onEmail?: (email: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

const DirectoryContactCard: React.FC<DirectoryContactCardProps> = ({
  contact,
  onCall,
  onEmail,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-all duration-200">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12 bg-gradient-to-br from-purple-500 to-blue-500">
          <AvatarFallback className="bg-transparent text-white font-semibold">
            {contact.avatar || contact.name.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div>
              <h4 className="font-semibold text-white">{contact.name}</h4>
              <p className="text-sm text-white/70">{contact.role}</p>
            </div>
            {onToggleFavorite && (
              <Button
                variant="ghost"
                size="icon"
                className="flex-shrink-0 h-8 w-8"
                onClick={() => onToggleFavorite(contact.id)}
              >
                <Star className={`w-4 h-4 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-white/40'}`} />
              </Button>
            )}
          </div>

          {contact.status && (
            <div className="flex items-center gap-1 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <p className="text-xs text-green-400">{contact.status}</p>
            </div>
          )}

          {contact.isOnline !== undefined && (
            <div className="flex items-center gap-1 mb-2">
              <div className={`w-2 h-2 rounded-full ${contact.isOnline ? 'bg-green-400' : 'bg-gray-400'}`} />
              <p className="text-xs text-white/60">{contact.isOnline ? 'Online' : 'Offline'}</p>
            </div>
          )}

          {contact.description && (
            <p className="text-xs text-white/50 mb-2">{contact.description}</p>
          )}

          {contact.hours && (
            <div className="flex items-center gap-1 text-xs text-white/60 mb-2">
              <Clock className="w-3 h-3" />
              {contact.hours}
            </div>
          )}

          {contact.address && (
            <div className="flex items-center gap-1 text-xs text-white/60 mb-2">
              <MapPin className="w-3 h-3" />
              {contact.address}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mt-3">
            {contact.phone && (
              <Button
                size="sm"
                onClick={() => onCall?.(contact.phone!)}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              >
                <Phone className="w-3 h-3 mr-1" />
                Call
              </Button>
            )}
            {contact.email && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onEmail?.(contact.email!)}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              >
                <Mail className="w-3 h-3 mr-1" />
                Email
              </Button>
            )}
            {contact.website && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(`https://${contact.website}`, '_blank')}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Website
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DirectoryContactCard;
