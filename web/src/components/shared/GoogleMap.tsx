import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface GoogleMapProps {
  lat?: number;
  lng?: number;
  address?: string;
  className?: string;
  height?: string;
  zoom?: number;
  markers?: { lat: number; lng: number; title?: string }[];
}

export function GoogleMap({
  lat = 40.7128,
  lng = -74.006,
  address,
  className,
  height = '300px',
  zoom = 15,
  markers,
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([lat, lng], zoom);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const defaultIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    if (markers && markers.length > 0) {
      markers.forEach((m) => {
        L.marker([m.lat, m.lng], { icon: defaultIcon })
          .addTo(map)
          .bindPopup(m.title || '');
      });
    } else {
      L.marker([lat, lng], { icon: defaultIcon }).addTo(map);
    }

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [lat, lng, zoom, markers]);

  if (address) {
    return (
      <div className={cn('rounded-2xl overflow-hidden border border-secondary-200 dark:border-dark-border', className)}>
        <iframe
          title="Map"
          width="100%"
          height={height}
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}&q=${encodeURIComponent(address)}`}
        />
      </div>
    );
  }

  return (
    <div className={cn('rounded-2xl overflow-hidden border border-secondary-200 dark:border-dark-border', className)}>
      <div ref={mapRef} style={{ width: '100%', height }} />
    </div>
  );
}
