import { cn } from '@/lib/utils';
import { getStatusColor } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  label?: string;
  className?: string;
  dot?: boolean;
}

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  assigned: 'Assigned',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  accepted: 'Accepted',
  rejected: 'Rejected',
  on_the_way: 'On the Way',
  arrived: 'Arrived',
  active: 'Active',
  inactive: 'Inactive',
  paid: 'Paid',
  unpaid: 'Unpaid',
  refunded: 'Refunded',
  partially_paid: 'Partial Payment',
};

export function StatusBadge({ status, label, className, dot = true }: StatusBadgeProps) {
  const displayLabel = label || statusLabels[status] || status.replace(/_/g, ' ');

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border',
        getStatusColor(status),
        className
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {displayLabel}
    </span>
  );
}