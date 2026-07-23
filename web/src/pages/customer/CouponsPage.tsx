import { motion } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { CouponCard } from '@/components/shared/CouponCard';
import { EmptyState } from '@/components/ui/empty-state';
import { TicketPercent } from 'lucide-react';
import { toast } from 'sonner';
import type { Coupon } from '@/types';

const coupons: Coupon[] = [
  { id: 'c1', code: 'WELCOME50', type: 'fixed', value: 500, min_order_amount: 1000, valid_from: '', valid_until: '2024-12-31', is_active: true, usage_count: 0 },
  { id: 'c2', code: 'SUMMER20', type: 'percentage', value: 20, min_order_amount: 500, max_discount: 1000, valid_from: '', valid_until: '2024-08-31', is_active: true, usage_count: 0 },
  { id: 'c3', code: 'FIRST100', type: 'fixed', value: 100, valid_from: '', valid_until: '2024-06-30', is_active: true, usage_count: 0 },
];

export default function CouponsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Available Coupons</h1>
        <p className="text-sm text-secondary-400 mb-6">Save more with these coupons</p>
        {coupons.length > 0 ? (
          <div className="space-y-4">
            {coupons.map((coupon, i) => (
              <motion.div
                key={coupon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <CouponCard
                  coupon={coupon}
                  onApply={(c) => toast.success(`Coupon ${c.code} applied!`)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<TicketPercent className="h-8 w-8" />}
            title="No coupons available"
            description="Check back later for new deals and discounts."
          />
        )}
      </div>
    </PageTransition>
  );
}
