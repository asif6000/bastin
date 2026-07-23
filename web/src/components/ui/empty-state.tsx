import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'flex flex-col items-center justify-center py-16 px-8 text-center',
        className
      )}
    >
      {icon && (
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-secondary-100 dark:bg-secondary-800 text-secondary-400 dark:text-secondary-500">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-secondary-800 dark:text-secondary-200">
        {title}
      </h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm text-secondary-500 dark:text-secondary-400">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
}