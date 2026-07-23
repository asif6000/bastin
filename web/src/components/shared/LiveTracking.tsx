import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { MapPin, Navigation, Clock } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import type { Employee } from '@/types';

interface LiveTrackingProps {
  staff?: Employee;
  estimatedArrival?: string;
  distance?: string;
  className?: string;
}

export function LiveTracking({ staff, estimatedArrival, distance, className }: LiveTrackingProps) {
  return (
    <div className={cn('rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border p-5', className)}>
      <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -inset-2 rounded-full bg-primary-500/20"
          />
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500 text-white">
            <Navigation className="h-6 w-6" />
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-secondary-900 dark:text-white">Live Tracking</p>
          <p className="text-xs text-secondary-400">Professional is on the way</p>
        </div>
      </div>

      {staff && (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary-50 dark:bg-secondary-800/50 mb-3">
          <Avatar name={staff.name} src={staff.avatar_url} size="md" status="online" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-secondary-900 dark:text-white">{staff.name}</p>
            <p className="text-xs text-secondary-400 capitalize">{staff.role}</p>
          </div>
          <a href={`tel:${staff.phone}`} className="text-xs font-medium text-primary-600 dark:text-primary-400">
            Call
          </a>
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-secondary-400">
        {estimatedArrival && (
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Arriving in {estimatedArrival}
          </span>
        )}
        {distance && (
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {distance} away
          </span>
        )}
      </div>
    </div>
  );
}
