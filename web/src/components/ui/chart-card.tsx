import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';
import { Card, CardHeader, CardTitle } from './card';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}

export function ChartCard({ title, subtitle, children, className, action }: ChartCardProps) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader>
        <div>
          <CardTitle>{title}</CardTitle>
          {subtitle && (
            <p className="mt-1 text-xs text-secondary-400">{subtitle}</p>
          )}
        </div>
        {action}
      </CardHeader>
      <div className="-mx-2">{children}</div>
    </Card>
  );
}