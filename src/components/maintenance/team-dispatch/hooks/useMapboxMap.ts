
import { useEffect, useRef, useState } from 'react';
import type mapboxgl from 'mapbox-gl';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { createMarkerElement, createPopupHTML } from '../utils/mapUtils';

interface UseMapboxMapProps {
  teamMembers: MaintenanceTeamMember[];
  selectedMember: MaintenanceTeamMember | null;
  onMemberSelect: (member: MaintenanceTeamMember | null) => void;
  mapboxToken: string;
}

export const useMapboxMap = ({
  teamMembers,
  selectedMember,
  onMemberSelect,
  mapboxToken
}: UseMapboxMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const markers = useRef<{ [key: string]: any }>({});
  const [mapboxgl, setMapboxgl] = useState<any>(null);
  const [isTokenValid, setIsTokenValid] = useState(false);

  // Load mapbox-gl dynamically
  useEffect(() => {
    import('mapbox-gl').then((module) => setMapboxgl(module.default));
  }, []);

  // Initialize map when token and mapboxgl are loaded
  useEffect(() => {
    if (!mapboxToken || !mapContainer.current || map.current || !mapboxgl) return;

    console.log('Initializing Mapbox with token:', mapboxToken.substring(0, 10) + '...');

    try {
      // Validate token format before setting
      if (!mapboxToken.startsWith('pk.')) {
        console.error('Invalid Mapbox token format');
        setIsTokenValid(false);
        return;
      }

      mapboxgl.accessToken = mapboxToken;
      setIsTokenValid(true);

      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        center: [-74.0060, 40.7128], // NYC default
        zoom: 12,
      });

      // Add map event listeners for debugging
      map.current.on('load', () => {
        console.log('Mapbox map loaded successfully');
      });

      map.current.on('error', (e) => {
        console.error('Mapbox map error:', e.error);
        setIsTokenValid(false);
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Add geolocate control
      map.current.addControl(
        new mapboxgl.GeolocateControl({
          positionOptions: {
            enableHighAccuracy: true
          },
          trackUserLocation: true,
          showUserHeading: true
        }),
        'top-right'
      );

    } catch (error) {
      console.error('Error initializing Mapbox:', error);
      setIsTokenValid(false);
    }
  }, [mapboxToken, mapboxgl]);

  // Update markers when team members change
  useEffect(() => {
    if (!map.current || !isTokenValid || !mapboxgl) return;

    console.log('Updating markers for', teamMembers.length, 'team members');

    // Clear existing markers
    Object.values(markers.current).forEach(marker => marker.remove());
    markers.current = {};

    // Add markers for each team member
    teamMembers.forEach((member) => {
      if (member.current_location) {
        const { lat, lng } = member.current_location;
        
        const markerElement = createMarkerElement(member);

        // Add click handler
        markerElement.addEventListener('click', () => {
          onMemberSelect(member);
        });

        // Create marker
        const marker = new mapboxgl.Marker(markerElement)
          .setLngLat([lng, lat])
          .addTo(map.current!);

        // Create popup
        const popup = new mapboxgl.Popup({ offset: 25 })
          .setHTML(createPopupHTML(member));

        marker.setPopup(popup);
        markers.current[member.id] = marker;
      }
    });

    // Fit map to show all markers
    if (teamMembers.length > 0) {
      const validLocations = teamMembers
        .filter(member => member.current_location)
        .map(member => [member.current_location!.lng, member.current_location!.lat]);

      if (validLocations.length > 0) {
        const bounds = new mapboxgl.LngLatBounds();
        validLocations.forEach(location => bounds.extend(location as [number, number]));
        map.current.fitBounds(bounds, { padding: 50 });
      }
    }
  }, [teamMembers, isTokenValid, onMemberSelect, mapboxgl]);

  // Highlight selected member
  useEffect(() => {
    Object.entries(markers.current).forEach(([memberId, marker]) => {
      const isSelected = selectedMember?.id === memberId;
      const markerElement = marker.getElement();
      markerElement.style.transform = isSelected ? 'scale(1.2)' : 'scale(1)';
      markerElement.style.zIndex = isSelected ? '1000' : '1';
    });
  }, [selectedMember]);

  return {
    mapContainer,
    isTokenValid
  };
};
