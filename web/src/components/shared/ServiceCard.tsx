import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Clock, Star, Heart, MapPin, TrendingUp } from 'lucide-react';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  index?: number;
  onWishlist?: (id: string) => void;
  isWishlisted?: boolean;
}

export function ServiceCard({ service, index = 0, onWishlist, isWishlisted }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <Link
        to={`/services/${service.id}`}
        className="group block"
      >
        <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border shadow-soft hover:shadow-soft-xl transition-all duration-500">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={service.image_urls?.[0] || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400'}
              alt={service.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {service.discounted_price && (
              <div className="absolute top-3 left-3">
                <motion.span
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-danger to-warning text-white text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-danger/30"
                >
                  <TrendingUp className="h-3 w-3" />
                  {Math.round((1 - service.discounted_price / service.price) * 100)}% OFF
                </motion.span>
              </div>
            )}

            {onWishlist && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.preventDefault();
                  onWishlist(service.id);
                }}
                className={cn(
                  'absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all shadow-lg',
                  isWishlisted
                    ? 'bg-danger text-white shadow-danger/40'
                    : 'bg-white/20 text-white hover:bg-white/40'
                )}
              >
                <Heart className={cn('h-4 w-4', isWishlisted && 'fill-current')} />
              </motion.button>
            )}

            <div className="absolute bottom-3 left-3 right-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/30 backdrop-blur-sm text-white">
                  <Star className="h-3 w-3 text-warning fill-current" />
                  <span className="text-xs font-semibold">{service.rating?.toFixed(1)}</span>
                  <span className="text-xs text-white/60">({service.review_count})</span>
                </div>
                {service.booking_count && (
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/30 backdrop-blur-sm text-white/80">
                    <MapPin className="h-3 w-3" />
                    <span className="text-[10px]">{service.booking_count}+ booked</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-secondary-900 dark:text-white text-sm leading-tight line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {service.name}
              </h3>
            </div>

            <p className="text-xs text-secondary-400 dark:text-secondary-500 line-clamp-2 mb-3 leading-relaxed">
              {service.description}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-secondary-100 dark:border-dark-border">
              <div className="flex items-center gap-1 text-xs text-secondary-400">
                <Clock className="h-3.5 w-3.5" />
                <span>{service.duration} min</span>
              </div>
              <div className="flex items-center gap-2">
                {service.discounted_price ? (
                  <>
                    <span className="text-xs text-secondary-400 line-through">${service.price}</span>
                    <span className="text-sm font-bold text-primary-600 dark:text-primary-400">${service.discounted_price}</span>
                  </>
                ) : (
                  <span className="text-sm font-bold text-secondary-900 dark:text-white">${service.price}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
