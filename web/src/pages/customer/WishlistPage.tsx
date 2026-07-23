import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import type { Service } from '@/types';

const wishlisted: Service[] = [
  { id: '1', name: 'AC Installation', description: 'Professional AC installation service', category_id: '1', price: 1499, discounted_price: 999, duration: 60, image_urls: ['https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400'], tags: [], is_active: true, rating: 4.8, review_count: 234, booking_count: 1200, created_at: '' },
  { id: '3', name: 'Deep Cleaning', description: 'Complete home deep cleaning', category_id: '4', price: 2999, duration: 120, image_urls: ['https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400'], tags: [], is_active: true, rating: 4.9, review_count: 456, booking_count: 2100, created_at: '' },
];

export default function WishlistPage() {
  const [items, setItems] = useState(wishlisted);

  const removeFromWishlist = (id: string) => {
    setItems((prev) => prev.filter((s) => s.id !== id));
    toast.success('Removed from wishlist');
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">My Wishlist</h1>
            <p className="text-sm text-secondary-400">{items.length} saved service{items.length !== 1 && 's'}</p>
          </div>
          {items.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => { setItems([]); toast.success('Wishlist cleared'); }}>
              <Trash2 className="h-4 w-4" />
              Clear All
            </Button>
          )}
        </div>
        {items.length > 0 ? (
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {items.map((service, i) => (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, x: 100 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <ServiceCard
                    service={service}
                    index={i}
                    isWishlisted
                    onWishlist={removeFromWishlist}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <EmptyState
            icon={<Heart className="h-8 w-8" />}
            title="Your wishlist is empty"
            description="Save services you love by tapping the heart icon."
            action={
              <a
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-600 text-white px-4 py-2 text-sm font-medium hover:bg-primary-500 transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                Browse Services
              </a>
            }
          />
        )}
      </div>
    </PageTransition>
  );
}
