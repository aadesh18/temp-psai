
import { useEffect, useRef, useState } from 'react';
import type mapboxgl from 'mapbox-gl';
import { createVendorMarkerElement, createVendorPopupHTML } from '../utils/vendorMapUtils';
import { VendorLocation } from '../types';

interface UseVendorMapboxMapProps {
  vendors: VendorLocation[];
  selectedVendor: VendorLocation | null;
  onVendorSelect: (vendor: VendorLocation | null) => void;
  mapboxToken: string;
}

export const useVendorMapboxMap = ({
  vendors,
  selectedVendor,
  onVendorSelect,
  mapboxToken
}: UseVendorMapboxMapProps) => {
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

    console.log('Initializing Vendor Mapbox with token:', mapboxToken.substring(0, 10) + '...');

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
        zoom: 11,
      });

      // Add map event listeners for debugging
      map.current.on('load', () => {
        console.log('Vendor Mapbox map loaded successfully');
      });

      map.current.on('error', (e) => {
        console.error('Vendor Mapbox map error:', e.error);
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
      console.error('Error initializing Vendor Mapbox:', error);
      setIsTokenValid(false);
    }
  }, [mapboxToken, mapboxgl]);

  // Update markers when vendors change
  useEffect(() => {
    if (!map.current || !isTokenValid || !mapboxgl) return;

    console.log('Updating vendor markers for', vendors.length, 'vendors');

    // Clear existing markers
    Object.values(markers.current).forEach(marker => marker.remove());
    markers.current = {};

    // Add markers for each vendor
    vendors.forEach((vendor) => {
      if (vendor.location) {
        const { lat, lng } = vendor.location;
        
        const markerElement = createVendorMarkerElement(vendor);

        // Add click handler
        markerElement.addEventListener('click', () => {
          onVendorSelect(vendor);
        });

        // Create marker
        const marker = new mapboxgl.Marker(markerElement)
          .setLngLat([lng, lat])
          .addTo(map.current!);

        // Create popup
        const popup = new mapboxgl.Popup({ offset: 25 })
          .setHTML(createVendorPopupHTML(vendor));

        marker.setPopup(popup);
        markers.current[vendor.id] = marker;
      }
    });

    // Fit map to show all markers
    if (vendors.length > 0) {
      const validLocations = vendors
        .filter(vendor => vendor.location)
        .map(vendor => [vendor.location!.lng, vendor.location!.lat]);

      if (validLocations.length > 0) {
        const bounds = new mapboxgl.LngLatBounds();
        validLocations.forEach(location => bounds.extend(location as [number, number]));
        map.current.fitBounds(bounds, { padding: 50 });
      }
    }
  }, [vendors, isTokenValid, onVendorSelect, mapboxgl]);

  // Highlight selected vendor
  useEffect(() => {
    Object.entries(markers.current).forEach(([vendorId, marker]) => {
      const isSelected = selectedVendor?.id === vendorId;
      const markerElement = marker.getElement();
      markerElement.style.transform = isSelected ? 'scale(1.2)' : 'scale(1)';
      markerElement.style.zIndex = isSelected ? '1000' : '1';
    });
  }, [selectedVendor]);

  return {
    mapContainer,
    isTokenValid
  };
};
