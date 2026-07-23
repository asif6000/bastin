import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface FilterBarProps {
  children: ReactNode;
  className?: string;
}

export function FilterBar({ children, className }: FilterBarProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border p-3',
        className
      )}
    >
      {children}
    </div>
  );
}