import { cn } from '@/lib/utils';
import { getInitials } from '@/lib/utils';
import { User } from 'lucide-react';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  fallback?: string;
  status?: 'online' | 'offline' | 'away' | 'busy';
}

const sizeClasses = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
  '2xl': 'h-24 w-24 text-2xl',
};

const statusColors = {
  online: 'bg-success',
  offline: 'bg-secondary-400',
  away: 'bg-warning',
  busy: 'bg-danger',
};

export function Avatar({ src, alt, name, size = 'md', className, fallback, status }: AvatarProps) {
  const initials = name ? getInitials(name) : fallback || '?';
  const hasImage = src && src.length > 0;

  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={cn(
          'relative overflow-hidden rounded-full bg-gradient-to-br from-primary-100 to-primary-300 dark:from-primary-500/30 dark:to-primary-700/30 flex items-center justify-center font-semibold text-primary-700 dark:text-primary-300',
          sizeClasses[size],
          className
        )}
      >
        {hasImage ? (
          <img src={src} alt={alt || name || 'Avatar'} className="h-full w-full object-cover" />
        ) : (
          <span className="select-none">{initials}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full ring-2 ring-white dark:ring-dark-card',
            statusColors[status],
            size === 'xs' ? 'h-1.5 w-1.5' : size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5'
          )}
        />
      )}
    </div>
  );
}