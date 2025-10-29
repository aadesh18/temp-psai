// Convert Property Risk Score (300-850) to percentage (0-100) for display
export const convertRiskScore = (propertyRiskScore: number): number => {
  return Math.round(((propertyRiskScore - 300) / 550) * 100);
};

// Get realistic coordinates based on property address
export const getCoordinatesFromAddress = (address: string, index: number): { lat: number; lng: number } => {
  // Extract coordinates based on known cities
  if (address.includes('Los Angeles')) return { lat: 34.0522, lng: -118.2437 };
  if (address.includes('San Jose')) return { lat: 37.3382, lng: -121.8863 };
  if (address.includes('Napa')) return { lat: 38.2975, lng: -122.2869 };
  if (address.includes('Oakland')) return { lat: 37.8044, lng: -122.2712 };
  if (address.includes('Malibu')) return { lat: 34.0259, lng: -118.7798 };
  if (address.includes('Sacramento')) return { lat: 38.5816, lng: -121.4944 };
  if (address.includes('Miami')) return { lat: 25.7617, lng: -80.1918 };
  if (address.includes('Orlando')) return { lat: 28.5383, lng: -81.3792 };
  if (address.includes('Tampa')) return { lat: 27.9506, lng: -82.4572 };
  if (address.includes('Jacksonville')) return { lat: 30.3322, lng: -81.6557 };
  if (address.includes('Dallas')) return { lat: 32.7767, lng: -96.7970 };
  if (address.includes('Houston')) return { lat: 29.7604, lng: -95.3698 };
  if (address.includes('Austin')) return { lat: 30.2672, lng: -97.7431 };
  if (address.includes('New York')) return { lat: 40.7128, lng: -74.0060 };
  if (address.includes('Boston')) return { lat: 42.3601, lng: -71.0589 };
  if (address.includes('Chicago')) return { lat: 41.8781, lng: -87.6298 };
  if (address.includes('Kansas City')) return { lat: 39.0997, lng: -94.5786 };
  
  // Default to scattered coordinates for other properties
  return {
    lat: 34.0522 + (index * 0.5) % 5,
    lng: -118.2437 + (index * 0.3) % 3
  };
};

// Generate location-based risk factors
export const generateLocationRisks = (address: string, locationRisk: number) => {
  const baseRisk = locationRisk || 50;
  const weatherRisk = Math.min(baseRisk + Math.floor(Math.random() * 20), 100);
  const seismicRisk = address.includes('CA') ? baseRisk + Math.floor(Math.random() * 30) : Math.floor(Math.random() * 40);
  const fireRisk = address.includes('CA') ? baseRisk + Math.floor(Math.random() * 25) : Math.floor(Math.random() * 50);
  const floodRisk = address.includes('FL') ? baseRisk + Math.floor(Math.random() * 20) : Math.floor(Math.random() * 40);

  return {
    weather: Math.min(weatherRisk, 100),
    seismic: Math.min(seismicRisk, 100),
    fire: Math.min(fireRisk, 100),
    flood: Math.min(floodRisk, 100),
  };
};