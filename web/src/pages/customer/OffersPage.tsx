import { motion } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { OfferCard } from '@/components/shared/OfferCard';
import { EmptyState } from '@/components/ui/empty-state';
import { Gift, Sparkles, Zap } from 'lucide-react';
import type { Offer } from '@/types';

const offers: Offer[] = [
  { id: '1', name: 'Summer Special - 20% Off', description: 'On all AC services', discount_type: 'percentage', discount_value: 20, valid_from: '', valid_until: '', is_active: true, image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800' },
  { id: '2', name: 'First Booking Discount', description: 'New customers get 15% off', discount_type: 'percentage', discount_value: 15, valid_from: '', valid_until: '', is_active: true, image_url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800' },
  { id: '3', name: 'Free Home Inspection', description: 'Free inspection worth $100 with maintenance package', discount_type: 'fixed', discount_value: 100, valid_from: '', valid_until: '', is_active: true, image_url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800' },
  { id: '4', name: 'Refer & Earn $10', description: 'Refer a friend and earn $10 credit', discount_type: 'fixed', discount_value: 10, valid_from: '', valid_until: '', is_active: true, image_url: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800' },
];

export default function OffersPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-warning/10 to-danger/10 text-warning text-sm font-medium mb-3 border border-warning/20"
          >
            <Zap className="h-4 w-4" />
            <span>Limited Time</span>
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-white">Special Offers</h1>
          <p className="text-sm text-secondary-400 mt-1">Exclusive deals and discounts for you</p>
        </div>
        {offers.length > 0 ? (
          <div className="space-y-6">
            {offers.map((offer, i) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
              >
                <OfferCard offer={offer} />
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Gift className="h-8 w-8" />}
            title="No offers available"
            description="Check back later for new deals."
          />
        )}
      </div>
    </PageTransition>
  );
}
