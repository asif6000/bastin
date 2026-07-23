import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/status-badge';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import type { Booking } from '@/types';

interface BookingCardProps {
  booking: Booking;
  className?: string;
}

export function BookingCard({ booking, className }: BookingCardProps) {
  return (
    <Link
      to={`/bookings/${booking.id}`}
      className={cn(
        'block rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border p-4 hover:shadow-soft-lg transition-all duration-200 hover:-translate-y-0.5',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-secondary-900 dark:text-white truncate">
            {booking.service?.name || 'Service'}
          </h3>
          <p className="text-xs text-secondary-400 mt-0.5">
            #{booking.booking_code || booking.id.slice(0, 8)}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>
      <div className="flex items-center gap-4 text-xs text-secondary-400 mb-3">
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {new Date(booking.scheduled_date).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric'
          })}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {booking.scheduled_time}
        </span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-secondary-100 dark:border-dark-border">
        <span className="text-sm font-bold text-secondary-900 dark:text-white">
          {formatCurrency(booking.total)}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium text-primary-600 dark:text-primary-400">
          View Details <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
