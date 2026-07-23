import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Tag, ArrowRight, Clock, Sparkles } from 'lucide-react';
import type { Offer } from '@/types';

interface OfferCardProps {
  offer: Offer;
  className?: string;
}

function CountdownTimer() {
  const [time, setTime] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <Clock className="h-3.5 w-3.5 text-warning" />
      <div className="flex items-center gap-1">
        {[
          { value: time.hours, label: 'H' },
          { value: time.minutes, label: 'M' },
          { value: time.seconds, label: 'S' },
        ].map((unit, i) => (
          <div key={unit.label} className="flex items-center gap-1">
            <span className="inline-flex items-center justify-center min-w-[28px] h-7 rounded-lg bg-white/15 backdrop-blur-sm text-white font-bold text-xs tabular-nums">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-xs text-white/60 mr-1">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OfferCard({ offer, className }: OfferCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className={cn(
        'relative overflow-hidden rounded-3xl cursor-pointer group',
        className
      )}
    >
      <div className="relative aspect-[21/9] sm:aspect-[3/1] overflow-hidden rounded-3xl">
        <img
          src={offer.image_url || 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800'}
          alt={offer.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        <div className="absolute top-3 left-3">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warning/20 backdrop-blur-md border border-warning/30 text-warning text-xs font-semibold"
          >
            <Sparkles className="h-3 w-3" />
            Limited Time
          </motion.span>
        </div>

        <div className="absolute top-3 right-3">
          <CountdownTimer />
        </div>

        <div className="absolute inset-0 flex items-center p-6 sm:p-10">
          <div className="max-w-lg">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="h-4 w-4 text-warning" />
              <span className="text-xs font-semibold text-warning uppercase tracking-wider">Special Offer</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">{offer.name}</h3>
            {offer.description && (
              <p className="text-sm text-white/70 line-clamp-2 mb-4 max-w-md leading-relaxed">{offer.description}</p>
            )}
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-bold text-sm shadow-lg shadow-primary-500/30"
              >
                <span>
                  {offer.discount_type === 'percentage'
                    ? `${offer.discount_value}% OFF`
                    : `$${offer.discount_value} OFF`
                  }
                </span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </motion.div>
              <span className="text-xs text-white/50">Limited slots available</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
