
import { supabase } from '@/integrations/supabase/client';

export interface LocationOptions {
  timeout?: number;
  maximumAge?: number;
  enableHighAccuracy?: boolean;
}

export interface TrackingStatus {
  isTracking: boolean;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  speed?: number;
  heading?: number;
  timestamp: string;
}

export class LocationService {
  private watchId: number | null = null;
  private isTracking: boolean = false;
  private currentTeamMemberId: string | null = null;

  constructor() {
    this.watchId = null;
    this.isTracking = false;
    this.currentTeamMemberId = null;
  }

  isSupported(): boolean {
    return 'geolocation' in navigator;
  }

  async requestPermission(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.isSupported()) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        () => resolve(true),
        (error) => {
          if (error.code === error.PERMISSION_DENIED) {
            resolve(false);
          } else {
            reject(error);
          }
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    });
  }

  async getCurrentPosition(options: LocationOptions = {}): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (!this.isSupported()) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      const positionOptions: PositionOptions = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
        ...options
      };

      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => reject(error),
        positionOptions
      );
    });
  }

  async startTracking(teamMemberId: string, options: LocationOptions = {}): Promise<void> {
    if (!this.isSupported()) {
      throw new Error('Geolocation is not supported');
    }

    if (this.watchId !== null) {
      this.stopTracking();
    }

    const trackingOptions: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 30000,
      ...options
    };

    this.watchId = navigator.geolocation.watchPosition(
      (position) => this.handleLocationUpdate(position, teamMemberId),
      (error) => this.handleLocationError(error),
      trackingOptions
    );

    this.isTracking = true;
    this.currentTeamMemberId = teamMemberId;
  }

  stopTracking(): void {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
      this.isTracking = false;
      this.currentTeamMemberId = null;
    }
  }

  getTrackingStatus(): TrackingStatus {
    return {
      isTracking: this.isTracking
    };
  }

  private async handleLocationUpdate(position: GeolocationPosition, teamMemberId: string): Promise<void> {
    console.log('Location updated for team member:', teamMemberId, position);
    
    try {
      // Store location in team_locations table
      const { error: locationError } = await supabase
        .from('team_locations')
        .insert({
          team_member_id: teamMemberId,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          speed: position.coords.speed,
          heading: position.coords.heading,
          location_type: 'tracking'
        });

      if (locationError) {
        console.error('Error storing location:', locationError);
        return;
      }

      // Update the team member's current_location with proper JSON structure
      // Cast to Json type to satisfy Supabase's type requirements
      const locationData = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        timestamp: new Date(position.timestamp).toISOString()
      } as const;

      const { error: updateError } = await supabase
        .from('maintenance_teams')
        .update({ 
          current_location: locationData as any, // Cast to any to satisfy Json type constraint
          updated_at: new Date().toISOString()
        })
        .eq('id', teamMemberId);

      if (updateError) {
        console.error('Error updating team member location:', updateError);
      }

    } catch (error) {
      console.error('Error in handleLocationUpdate:', error);
    }
  }

  private handleLocationError(error: GeolocationPositionError): void {
    console.error('Location error:', error);
    switch (error.code) {
      case error.PERMISSION_DENIED:
        console.error('Location access denied by user.');
        break;
      case error.POSITION_UNAVAILABLE:
        console.error('Location information is unavailable.');
        break;
      case error.TIMEOUT:
        console.error('The request to get user location timed out.');
        break;
      default:
        console.error('An unknown error occurred.');
    }
  }
}

export const locationService = new LocationService();
