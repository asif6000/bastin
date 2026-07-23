import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Bell, Info, AlertCircle, CheckCircle, X } from 'lucide-react';
import type { Notification } from '@/types';

interface NotificationItemProps {
  notification: Notification;
  onMarkRead?: (id: string) => void;
  className?: string;
}

const typeIcons = {
  info: Info,
  warning: AlertCircle,
  success: CheckCircle,
  alert: AlertCircle,
};

export function NotificationItem({ notification, onMarkRead, className }: NotificationItemProps) {
  const Icon = typeIcons[notification.type as keyof typeof typeIcons] || Bell;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        'relative flex items-start gap-3 p-4 rounded-2xl transition-colors',
        notification.is_read
          ? 'bg-white dark:bg-dark-card'
          : 'bg-primary-50 dark:bg-primary-500/5',
        className
      )}
    >
      <div className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl',
        notification.is_read
          ? 'bg-secondary-100 dark:bg-secondary-800 text-secondary-400'
          : 'bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400'
      )}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className={cn(
            'text-sm leading-tight',
            notification.is_read
              ? 'font-medium text-secondary-600 dark:text-secondary-400'
              : 'font-semibold text-secondary-900 dark:text-white'
          )}>
            {notification.title}
          </h4>
          {!notification.is_read && (
            <span className="h-2 w-2 rounded-full bg-primary-500 shrink-0 mt-1.5" />
          )}
        </div>
        <p className="text-xs text-secondary-400 mt-1 line-clamp-2">{notification.body}</p>
        <p className="text-[10px] text-secondary-400 mt-1.5">
          {new Date(notification.created_at).toLocaleString()}
        </p>
      </div>
      {onMarkRead && !notification.is_read && (
        <button
          onClick={() => onMarkRead(notification.id)}
          className="p-1 rounded-lg text-secondary-300 hover:text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </motion.div>
  );
}
