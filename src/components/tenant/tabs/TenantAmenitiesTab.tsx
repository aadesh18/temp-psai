import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { 
  Calendar, 
  Clock, 
  Plus,
  Dumbbell,
  Car,
  Users,
  Coffee,
  Wifi
} from 'lucide-react';
import { toast } from 'sonner';

interface TenantProfile {
  id: string;
  property_id: string;
}

interface AmenityBooking {
  id: string;
  amenity_type: string;
  amenity_name: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  guest_count: number;
  special_requests?: string;
}

interface TenantAmenitiesTabProps {
  tenantProfile: TenantProfile;
}

const TenantAmenitiesTab: React.FC<TenantAmenitiesTabProps> = ({ tenantProfile }) => {
  const [bookings, setBookings] = useState<AmenityBooking[]>([]);
  const [showNewBooking, setShowNewBooking] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // New booking form state
  const [selectedAmenity, setSelectedAmenity] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');

  const amenities = [
    { id: 'gym', name: 'Fitness Center', icon: Dumbbell, color: 'bg-blue-100 text-blue-800' },
    { id: 'pool', name: 'Swimming Pool', icon: Users, color: 'bg-cyan-100 text-cyan-800' },
    { id: 'conference_room', name: 'Conference Room', icon: Users, color: 'bg-primary/10 text-primary' },
    { id: 'parking', name: 'Guest Parking', icon: Car, color: 'bg-gray-100 text-gray-800' },
    { id: 'lounge', name: 'Community Lounge', icon: Coffee, color: 'bg-orange-100 text-orange-800' },
    { id: 'business_center', name: 'Business Center', icon: Wifi, color: 'bg-green-100 text-green-800' }
  ];

  useEffect(() => {
    loadBookings();
  }, [tenantProfile.id]);

  const loadBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('amenity_bookings')
        .select('*')
        .eq('tenant_profile_id', tenantProfile.id)
        .order('booking_date', { ascending: true });

      if (error) throw error;
      setBookings(data as any || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedAmenity || !bookingDate || !startTime || !endTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const selectedAmenityData = amenities.find(a => a.id === selectedAmenity);
      
      const { error } = await supabase
        .from('amenity_bookings')
        .insert({
          tenant_profile_id: tenantProfile.id,
          property_id: tenantProfile.property_id,
          amenity_type: selectedAmenity,
          amenity_name: selectedAmenityData?.name || selectedAmenity,
          booking_date: bookingDate,
          start_time: startTime,
          end_time: endTime,
          guest_count: guestCount,
          special_requests: specialRequests || null,
          status: 'confirmed'
        });

      if (error) throw error;

      toast.success('Amenity booked successfully!');
      setSelectedAmenity('');
      setBookingDate('');
      setStartTime('');
      setEndTime('');
      setGuestCount(1);
      setSpecialRequests('');
      setShowNewBooking(false);
      loadBookings();
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error('Failed to book amenity');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (time: string) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const isUpcoming = (bookingDate: string) => {
    return new Date(bookingDate) >= new Date();
  };

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 py-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Building Amenities</h2>
        <Button 
          onClick={() => setShowNewBooking(true)}
          size="sm"
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Book Amenity
        </Button>
      </div>

      {/* New Booking Form */}
      {showNewBooking && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Book an Amenity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitBooking} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Amenity</label>
                <div className="grid grid-cols-2 gap-2">
                  {amenities.map((amenity) => {
                    const Icon = amenity.icon;
                    return (
                      <Button
                        key={amenity.id}
                        type="button"
                        variant={selectedAmenity === amenity.id ? "default" : "outline"}
                        onClick={() => setSelectedAmenity(amenity.id)}
                        className="h-16 flex-col gap-1"
                      >
                        <Icon className="h-5 w-5" />
                        <span className="text-xs">{amenity.name}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Date</label>
                  <Input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Guests</label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Start Time</label>
                  <Input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">End Time</label>
                  <Input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Special Requests (Optional)</label>
                <Input
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Any special setup or requirements..."
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  Book Amenity
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowNewBooking(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Bookings List */}
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2 text-sm font-medium">
          <span>Upcoming</span>
          <span>Past</span>
          <span>All</span>
        </div>

        {bookings.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                No amenity bookings yet. Book your first amenity to get started.
              </p>
            </CardContent>
          </Card>
        ) : (
          bookings.map((booking) => {
            const amenityData = amenities.find(a => a.id === booking.amenity_type);
            const Icon = amenityData?.icon || Calendar;
            
            return (
              <Card key={booking.id} className={isUpcoming(booking.booking_date) ? 'border-primary/20' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${amenityData?.color || 'bg-gray-100'}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">{booking.amenity_name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {guestCount} guest{guestCount !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(booking.status)}>
                      {booking.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(booking.booking_date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>
                        {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
                      </span>
                    </div>
                  </div>

                  {booking.special_requests && (
                    <div className="mt-2 pt-2 border-t">
                      <p className="text-xs text-muted-foreground">
                        <strong>Special requests:</strong> {booking.special_requests}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TenantAmenitiesTab;