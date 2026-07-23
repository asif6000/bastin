import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TicketPercent, Copy, Check, Clock } from 'lucide-react';
import { useState } from 'react';
import type { Coupon } from '@/types';

interface CouponCardProps {
  coupon: Coupon;
  onApply?: (coupon: Coupon) => void;
  applied?: boolean;
  className?: string;
}

export function CouponCard({ coupon, onApply, applied, className }: CouponCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isExpired = new Date(coupon.valid_until) < new Date();

  return (
    <div className={cn(
      'relative overflow-hidden rounded-2xl border p-5 transition-all duration-200',
      applied
        ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
        : 'bg-white dark:bg-dark-card border-secondary-200 dark:border-dark-border hover:shadow-soft',
      className
    )}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-500/5 to-transparent rounded-bl-full" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
          <TicketPercent className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="primary" size="lg" className="font-mono tracking-wider">
              {coupon.code}
            </Badge>
            {isExpired && <Badge variant="danger" size="sm">Expired</Badge>}
          </div>
          <p className="text-sm font-semibold text-secondary-900 dark:text-white mb-1">
            {coupon.type === 'percentage'
              ? `${coupon.value}% OFF`
              : `${formatCurrency(coupon.value)} OFF`
            }
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary-400">
            {coupon.min_order_amount && (
              <span>Min. order: {formatCurrency(coupon.min_order_amount)}</span>
            )}
            {coupon.max_discount && (
              <span>Max. discount: {formatCurrency(coupon.max_discount)}</span>
            )}
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Expires {new Date(coupon.valid_until).toLocaleDateString()}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-secondary-500 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          {onApply && !isExpired && (
            <Button
              size="sm"
              variant={applied ? 'outline' : 'primary'}
              onClick={() => onApply(coupon)}
            >
              {applied ? 'Remove' : 'Apply'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
