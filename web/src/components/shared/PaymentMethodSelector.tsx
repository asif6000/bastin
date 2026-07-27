import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Building2, Wallet, Banknote, Landmark, IndianRupee } from 'lucide-react';

const paymentMethods = [
  { id: 'stripe', label: 'Credit/Debit Card', icon: CreditCard, description: 'Pay with Visa, Mastercard, Amex' },
  { id: 'sslcommerz', label: 'SSLCommerz', icon: Landmark, description: 'Secure online payment gateway' },
  { id: 'razorpay', label: 'Razorpay', icon: IndianRupee, description: 'Pay with UPI, Net Banking, Cards' },
  { id: 'bkash', label: 'bKash', icon: Smartphone, description: 'Pay with bKash' },
  { id: 'nagad', label: 'Nagad', icon: Smartphone, description: 'Pay with Nagad' },
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote, description: 'Pay when service is delivered' },
  { id: 'wallet', label: 'Wallet', icon: Wallet, description: 'Pay using your wallet balance' },
];

interface PaymentMethodSelectorProps {
  value: string;
  onChange: (method: string) => void;
  className?: string;
}

export function PaymentMethodSelector({ value, onChange, className }: PaymentMethodSelectorProps) {
  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-3', className)}>
      {paymentMethods.map((method, index) => {
        const Icon = method.icon;
        const selected = value === method.id;

        return (
          <motion.button
            key={method.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onChange(method.id)}
            className={cn(
              'flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-200',
              selected
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10 shadow-soft'
                : 'border-secondary-200 dark:border-dark-border bg-white dark:bg-dark-card hover:border-primary-300 hover:shadow-soft'
            )}
          >
            <div className={cn(
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors',
              selected
                ? 'bg-primary-500 text-white'
                : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-500'
            )}>
              <Icon className="h-6 w-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={cn(
                'text-sm font-semibold',
                selected ? 'text-primary-700 dark:text-primary-400' : 'text-secondary-900 dark:text-white'
              )}>
                {method.label}
              </p>
              <p className="text-xs text-secondary-400 mt-0.5">{method.description}</p>
            </div>
            <div className={cn(
              'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all',
              selected
                ? 'border-primary-500 bg-primary-500'
                : 'border-secondary-300 dark:border-secondary-600'
            )}>
              {selected && <div className="h-2 w-2 rounded-full bg-white" />}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
