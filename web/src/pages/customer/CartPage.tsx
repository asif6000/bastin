import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageTransition } from '@/components/shared/PageTransition';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { ShoppingCart, Trash2, ArrowLeft, ChevronRight, Sparkles, Tag } from 'lucide-react';
import { toast } from 'sonner';

export default function CartPage() {
  const { items, removeItem, clearCart, getTotal } = useCartStore();
  const total = getTotal();

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Shopping Cart</h1>
            <p className="text-sm text-secondary-400 mt-1">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
          </div>
          {items.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => { clearCart(); toast.success('Cart cleared'); }}
              className="text-danger hover:bg-danger/5"
            >
              <Trash2 className="h-4 w-4 mr-1.5" />
              Clear All
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <EmptyState
            icon={<ShoppingCart className="h-8 w-8" />}
            title="Your cart is empty"
            description="Browse services and add items to get started."
            action={
              <Link to="/services">
                <Button>
                  <Sparkles className="h-4 w-4 mr-1.5" />
                  Browse Services
                </Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.service.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  layout
                >
                  <Card className="p-4 sm:p-5 flex items-center gap-4 rounded-2xl shadow-soft hover:shadow-soft-lg transition-shadow border border-secondary-100 dark:border-dark-border">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-secondary-900 dark:text-white truncate">
                        {item.service.name}
                      </h3>
                      {item.addOns.length > 0 && (
                        <p className="text-xs text-secondary-400 mt-0.5">
                          Add-ons: {item.addOns.map((a) => a.name).join(', ')}
                        </p>
                      )}
                      <p className="text-sm font-bold text-primary-600 dark:text-primary-400 mt-1">
                        {formatCurrency(item.service.discounted_price || item.service.price)}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => { removeItem(item.service.id); toast.success('Removed from cart'); }}
                      className="h-9 w-9 rounded-xl bg-danger/5 text-danger hover:bg-danger/10 transition-colors flex items-center justify-center"
                    >
                      <Trash2 className="h-4 w-4" />
                    </motion.button>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-5 sm:p-6 rounded-2xl shadow-soft border border-secondary-100 dark:border-dark-border">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-secondary-100 dark:border-dark-border">
                  <span className="text-secondary-500 text-sm">Subtotal ({items.length} items)</span>
                  <span className="text-secondary-900 dark:text-white font-semibold">{formatCurrency(total)}</span>
                </div>
                <div className="flex items-center gap-2 mb-4 text-xs text-accent-600 dark:text-accent-400">
                  <Tag className="h-3 w-3" />
                  <span>Free cancellation within 2 hours</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-secondary-900 dark:text-white">Total</span>
                  <span className="text-2xl font-black text-primary-600 dark:text-primary-400">{formatCurrency(total)}</span>
                </div>
                <Link to="/checkout/cart">
                  <Button className="w-full rounded-xl" size="lg">
                    Proceed to Checkout
                    <ChevronRight className="h-5 w-5 ml-1.5" />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </div>
        )}

        <div className="mt-6">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-secondary-500 hover:text-primary-600 transition-colors group">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Continue Shopping
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
