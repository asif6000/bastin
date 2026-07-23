import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin } from 'lucide-react';
import type { Employee } from '@/types';

interface StaffCardProps {
  staff: Employee;
  selected?: boolean;
  onSelect?: (staff: Employee) => void;
}

export function StaffCard({ staff, selected, onSelect }: StaffCardProps) {
  return (
    <button
      onClick={() => onSelect?.(staff)}
      className={cn(
        'w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-200',
        selected
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10 shadow-soft'
          : 'border-secondary-200 dark:border-dark-border bg-white dark:bg-dark-card hover:border-primary-300 hover:shadow-soft'
      )}
    >
      <Avatar
        name={staff.name}
        src={staff.avatar_url}
        size="lg"
        status={staff.is_available ? 'online' : 'offline'}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h4 className="font-semibold text-sm text-secondary-900 dark:text-white truncate">
            {staff.name}
          </h4>
          <Badge variant={staff.is_available ? 'success' : 'default'} size="sm">
            {staff.is_available ? 'Available' : 'Busy'}
          </Badge>
        </div>
        <p className="text-xs text-secondary-400 capitalize mb-1">{staff.role}</p>
        <div className="flex items-center gap-3 text-xs text-secondary-400">
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 text-warning fill-current" />
            {staff.rating?.toFixed(1)}
          </span>
          <span>{staff.completed_jobs} jobs</span>
        </div>
      </div>
    </button>
  );
}
