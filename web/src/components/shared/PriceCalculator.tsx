import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Check } from 'lucide-react';
import type { ServiceAddOn } from '@/types';

interface PriceCalculatorProps {
  basePrice: number;
  discountedPrice?: number;
  addOns?: ServiceAddOn[];
  selectedAddOns?: string[];
  onToggleAddOn?: (id: string) => void;
  taxRate?: number;
  className?: string;
}

export function PriceCalculator({
  basePrice,
  discountedPrice,
  addOns = [],
  selectedAddOns = [],
  onToggleAddOn,
  taxRate = 0,
  className
}: PriceCalculatorProps) {
  const addOnsTotal = useMemo(() => {
    return addOns
      .filter((a) => selectedAddOns.includes(a.id))
      .reduce((sum, a) => sum + a.price, 0);
  }, [addOns, selectedAddOns]);

  const servicePrice = discountedPrice || basePrice;
  const subtotal = servicePrice + addOnsTotal;
  const taxAmount = subtotal * taxRate;
  const total = subtotal + taxAmount;
  const savings = basePrice - (discountedPrice || basePrice);

  return (
    <div className={cn('space-y-4', className)}>
      {addOns.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-secondary-900 dark:text-white">Add-ons</h4>
          <div className="space-y-2">
            {addOns.map((addon) => (
              <button
                key={addon.id}
                onClick={() => onToggleAddOn?.(addon.id)}
                className={cn(
                  'w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-200',
                  selectedAddOns.includes(addon.id)
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                    : 'border-secondary-200 dark:border-dark-border hover:border-primary-300'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-md border transition-all',
                    selectedAddOns.includes(addon.id)
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : 'border-secondary-300 dark:border-secondary-600'
                  )}>
                    {selectedAddOns.includes(addon.id) && <Check className="h-3 w-3" />}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">{addon.name}</p>
                    {addon.description && (
                      <p className="text-xs text-secondary-400">{addon.description}</p>
                    )}
                  </div>
                </div>
                <span className="text-sm font-semibold text-secondary-900 dark:text-white">
                  +{formatCurrency(addon.price)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-secondary-50 dark:bg-secondary-800/50 p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-secondary-500">Service Price</span>
          <span className="font-medium text-secondary-900 dark:text-white">
            {formatCurrency(servicePrice)}
          </span>
        </div>
        {savings > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-success">You Save</span>
            <span className="font-medium text-success">{formatCurrency(savings)}</span>
          </div>
        )}
        {addOnsTotal > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-secondary-500">Add-ons</span>
            <span className="font-medium text-secondary-900 dark:text-white">
              +{formatCurrency(addOnsTotal)}
            </span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-secondary-500">Subtotal</span>
          <span className="font-medium text-secondary-900 dark:text-white">
            {formatCurrency(subtotal)}
          </span>
        </div>
        {taxRate > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-secondary-500">Tax ({(taxRate * 100)}%)</span>
            <span className="font-medium text-secondary-900 dark:text-white">
              {formatCurrency(taxAmount)}
            </span>
          </div>
        )}
        <div className="flex justify-between pt-2 border-t border-secondary-200 dark:border-secondary-700">
          <span className="text-base font-bold text-secondary-900 dark:text-white">Total</span>
          <span className="text-base font-bold text-primary-600 dark:text-primary-400">
            {formatCurrency(total)}
          </span>
        </div>
      </div>
    </div>
  );
}
