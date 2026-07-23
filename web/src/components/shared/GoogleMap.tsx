import { cn } from '@/lib/utils';

interface GoogleMapProps {
  lat?: number;
  lng?: number;
  address?: string;
  className?: string;
  height?: string;
}

export function GoogleMap({ lat = 40.7128, lng = -74.006, address, className, height = '300px' }: GoogleMapProps) {
  const src = address
    ? `https://www.google.com/maps/embed/v1/place?key=&q=${encodeURIComponent(address)}`
    : `https://www.google.com/maps/embed/v1/view?key=&center=${lat},${lng}&zoom=15`;

  return (
    <div className={cn('rounded-2xl overflow-hidden border border-secondary-200 dark:border-dark-border', className)}>
      <iframe
        title="Map"
        width="100%"
        height={height}
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={src}
      />
    </div>
  );
}
