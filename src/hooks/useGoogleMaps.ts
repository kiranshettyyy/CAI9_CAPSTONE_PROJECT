import { useEffect, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

// Empty API key - to be filled later
const GOOGLE_MAPS_API_KEY = '';

interface GoogleMapsConfig {
  center: { lat: number; lng: number };
  zoom: number;
  region: string;
}

const INDIA_CONFIG: GoogleMapsConfig = {
  center: { lat: 20.5937, lng: 78.9629 }, // Center of India
  zoom: 6,
  region: 'IN'
};

export const useGoogleMaps = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!GOOGLE_MAPS_API_KEY) {
      setError('Google Maps API key not configured');
      return;
    }

    const loader = new Loader({
      apiKey: GOOGLE_MAPS_API_KEY,
      version: 'weekly',
      libraries: ['places', 'geometry'],
      region: INDIA_CONFIG.region,
      language: 'en-IN'
    });

    loader
      .load()
      .then(() => {
        setIsLoaded(true);
        setError(null);
      })
      .catch((err) => {
        setError('Failed to load Google Maps');
        console.error('Google Maps loading error:', err);
      });
  }, []);

  const createMap = (element: HTMLElement, options?: Partial<GoogleMapsConfig>) => {
    if (!isLoaded || !(window as any).google) {
      throw new Error('Google Maps not loaded');
    }

    const config = { ...INDIA_CONFIG, ...options };
    
    return new (window as any).google.maps.Map(element, {
      center: config.center,
      zoom: config.zoom,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      styles: [
        {
          featureType: 'transit.station.rail',
          elementType: 'all',
          stylers: [{ visibility: 'on' }, { color: '#2563eb' }]
        },
        {
          featureType: 'transit.line.rail',
          elementType: 'all', 
          stylers: [{ visibility: 'on' }, { color: '#f97316' }]
        }
      ]
    });
  };

  return {
    isLoaded,
    error,
    createMap,
    config: INDIA_CONFIG
  };
};