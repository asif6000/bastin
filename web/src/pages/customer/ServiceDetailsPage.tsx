import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { PageTransition } from '@/components/shared/PageTransition';
import { ReviewCard } from '@/components/shared/ReviewCard';
import { PriceCalculator } from '@/components/shared/PriceCalculator';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion } from '@/components/ui/accordion';
import { EmptyState } from '@/components/ui/empty-state';
import {
  ArrowLeft, Clock, Star, Heart, Share2, Shield, Award, ChevronRight,
  MapPin, RefreshCw, MessageCircle, Wrench, CheckCircle, Sparkles,
  ChevronLeft, ChevronUp, Tag, Users, Zap, Phone, Package, X,
} from 'lucide-react';
import { servicesApi } from '@/api/services.api';
import { miscApi } from '@/api/misc.api';
import type { Service, Review, ServiceAddOn } from '@/types';

function ImageGallery({ images }: { images: string[] }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-3">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-secondary-100 dark:bg-secondary-800 group"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={selected}
            src={images[selected]}
            alt=""
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full aspect-[16/9] object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {images.length > 1 && (
          <>
            <button
              onClick={() => setSelected((p) => (p - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-secondary-700 opacity-0 group-hover:opacity-100 hover:bg-white transition-all shadow-lg"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setSelected((p) => (p + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-secondary-700 opacity-0 group-hover:opacity-100 hover:bg-white transition-all shadow-lg"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === selected ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {images.map((url, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(i)}
              className={`relative shrink-0 overflow-hidden rounded-xl w-20 h-16 transition-all ${
                i === selected ? 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-dark-card' : 'opacity-60 hover:opacity-90'
              }`}
            >
              <img src={url} alt="" className="h-full w-full object-cover" />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}

function FloatingCart({ total, onBook }: { total: number; onBook: () => void }) {
  const [visible, setVisible] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current > 600 && current > lastScroll.current + 50) setVisible(true);
      else if (current < lastScroll.current - 50 || current < 600) setVisible(false);
      lastScroll.current = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-secondary-200 dark:border-dark-border bg-white/95 dark:bg-dark-card/95 backdrop-blur-xl p-4 lg:hidden"
        >
          <div className="mx-auto max-w-7xl flex items-center justify-between">
            <div>
              <p className="text-xs text-secondary-400">Total Price</p>
              <p className="text-xl font-bold text-primary-600 dark:text-primary-400">${total}</p>
            </div>
            <Button onClick={onBook} size="md" className="shadow-lg">
              <Wrench className="h-4 w-4 mr-2" />
              Book Now
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ServiceDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const { data: service } = useQuery({
    queryKey: ['service', id],
    queryFn: () => servicesApi.getServiceById(id!),
    enabled: !!id,
    staleTime: 60 * 1000,
  });

  const { data: reviewsData } = useQuery({
    queryKey: ['reviews', 'service', id],
    queryFn: () => miscApi.getReviews({ serviceId: id!, limit: '10' }),
    enabled: !!id,
    staleTime: 60 * 1000,
  });

  const { data: relatedData } = useQuery({
    queryKey: ['services', 'related', service?.category_id],
    queryFn: () => servicesApi.getServices({ category: service!.category_id, limit: '4' }),
    enabled: !!service?.category_id,
    staleTime: 60 * 1000,
  });

  const addOns: ServiceAddOn[] = [];
  const reviews: Review[] = reviewsData?.data || [];
  const relatedServices: Service[] = relatedData?.data || [];

  const faqItems = [
    { value: '1', title: 'How long does it take?', content: `Standard service takes approximately ${service?.duration || 60} minutes. Our team works efficiently to minimize disruption.` },
    { value: '2', title: 'Do you provide materials?', content: 'We bring all necessary tools. Special materials may need to be provided by the customer.' },
    { value: '3', title: 'Is there a warranty?', content: 'Yes, we offer a warranty on all our work. Duration varies by service type.' },
    { value: '4', title: 'Can I reschedule?', content: 'Yes, you can reschedule up to 2 hours before the appointment at no extra cost.' },
    { value: '5', title: 'What areas do you cover?', content: 'We cover all major areas. Enter your location during booking to check availability.' },
  ];

  const highlights = [
    { icon: Shield, label: 'Certified Technicians', desc: 'Background checked & trained' },
    { icon: Clock, label: 'Fast Service', desc: 'Same-day availability' },
    { icon: RefreshCw, label: 'Free Reservice', desc: 'If not 100% satisfied' },
    { icon: MessageCircle, label: '24/7 Support', desc: 'Always here to help' },
  ];

  const handleShare = async () => {
    if (!service) return;
    if (navigator.share) {
      await navigator.share({ title: service.name, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setShareOpen(true);
      setTimeout(() => setShareOpen(false), 2000);
    }
  };

  if (!id) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-secondary-400">Invalid service ID</p>
        </div>
      </PageTransition>
    );
  }

  if (!service) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-secondary-400">Loading service details...</p>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-8">
        {/* Back + Actions Row */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
                isWishlisted ? 'bg-danger/10 text-danger' : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-500 hover:bg-secondary-200 dark:hover:bg-secondary-700'
              }`}
            >
              <Heart className={`h-[18px] w-[18px] ${isWishlisted && 'fill-current'}`} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShare}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-secondary-100 dark:bg-secondary-800 text-secondary-500 hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-colors"
            >
              <Share2 className="h-[18px] w-[18px]" />
              <AnimatePresence>
                {shareOpen && (
                  <motion.span
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-secondary-900 dark:bg-white text-white dark:text-secondary-900 px-3 py-1.5 text-xs font-medium shadow-lg"
                  >
                    Link copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-7 space-y-8">
            <ImageGallery images={service.image_urls} />

            {/* Service Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <div className="flex items-center gap-1 bg-warning/10 text-warning px-2.5 py-1 rounded-lg text-xs font-semibold">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {service.rating}
                </div>
                <span className="text-xs text-secondary-400">({service.review_count} reviews)</span>
                <span className="text-secondary-300">•</span>
                <div className="flex items-center gap-1 text-xs text-secondary-500">
                  <Clock className="h-3.5 w-3.5" />
                  {service.duration} min
                </div>
                <span className="text-secondary-300">•</span>
                <div className="flex items-center gap-1 text-xs text-secondary-500">
                  <Users className="h-3.5 w-3.5" />
                  {service.booking_count}+ booked
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary-900 dark:text-white leading-tight">
                    {service.name}
                  </h1>
                  <div className="flex items-center gap-2 mt-2">
                    <MapPin className="h-4 w-4 text-primary-500" />
                    <span className="text-sm text-secondary-500">Available in Dubai</span>
                  </div>
                </div>
                <div className="hidden sm:block text-right shrink-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-primary-600 dark:text-primary-400">
                      ${service.discounted_price || service.price}
                    </span>
                    {service.discounted_price && (
                      <span className="text-base text-secondary-400 line-through">${service.price}</span>
                    )}
                  </div>
                  {service.discounted_price && (
                    <Badge variant="danger" className="mt-1">
                      Save ${service.price - service.discounted_price}
                    </Badge>
                  )}
                </div>
              </div>

              <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed mt-4">
                {service.description}
              </p>

              {service.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {service.tags.map((tag) => (
                    <Badge key={tag} variant="primary" className="capitalize flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                {highlights.map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -2 }}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-secondary-50 dark:bg-secondary-800/50 border border-secondary-100 dark:border-dark-border"
                  >
                    <item.icon className="h-4 w-4 text-primary-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-secondary-900 dark:text-white">{item.label}</p>
                      <p className="text-[10px] text-secondary-400">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border shadow-soft-lg overflow-hidden"
              >
                {/* Price Header */}
                <div className="p-6 pb-4 border-b border-secondary-100 dark:border-dark-border">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-primary-600 dark:text-primary-400">
                      ${service.discounted_price || service.price}
                    </span>
                    {service.discounted_price && (
                      <>
                        <span className="text-lg text-secondary-400 line-through">${service.price}</span>
                        <Badge variant="danger" className="ml-auto">
                          {Math.round((1 - service.discounted_price / service.price) * 100)}% OFF
                        </Badge>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-secondary-400 mt-1">+ taxes and add-ons as applicable</p>
                </div>

                <div className="p-6 space-y-4">
                  <PriceCalculator
                    basePrice={service.discounted_price || service.price}
                    addOns={addOns}
                    taxRate={0.05}
                  />

                  <div className="space-y-2 pt-2 border-t border-secondary-100 dark:border-dark-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-secondary-500 flex items-center gap-1.5">
                        <Package className="h-3.5 w-3.5" /> Service fee
                      </span>
                      <span className="font-medium text-secondary-900 dark:text-white">Included</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-secondary-500 flex items-center gap-1.5">
                        <Zap className="h-3.5 w-3.5" /> Response time
                      </span>
                      <span className="font-medium text-secondary-900 dark:text-white">&lt; 30 min</span>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                    className="w-full shadow-lg shadow-primary-500/20"
                    size="md"
                      onClick={() => navigate(`/booking/${id}`)}
                    >
                      <Wrench className="h-5 w-5 mr-2" />
                      Book Now
                    </Button>
                  </motion.div>

                  <div className="flex items-center justify-center gap-4 text-xs text-secondary-400">
                    <span className="flex items-center gap-1"><CheckCircle className="h-3.5 w-3.5 text-green-500" /> Free cancellation</span>
                    <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5 text-green-500" /> Secure payment</span>
                  </div>
                </div>
              </motion.div>

              {/* Quick Info Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border p-5 shadow-soft"
              >
                <h3 className="font-semibold text-secondary-900 dark:text-white text-sm mb-3">Quick Info</h3>
                <div className="space-y-2.5">
                  {[
                    { icon: Clock, label: 'Duration', value: `${service.duration} min` },
                    { icon: Shield, label: 'Warranty', value: '1 year' },
                    { icon: MapPin, label: 'Coverage', value: 'All Dubai' },
                    { icon: Phone, label: 'Support', value: '24/7 helpline' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-secondary-500">
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </div>
                      <span className="font-medium text-secondary-900 dark:text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16 max-w-4xl"
        >
          <div className="mb-6">
            <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-widest">FAQ</span>
            <h2 className="text-xl font-bold text-secondary-900 dark:text-white mt-1">Frequently Asked Questions</h2>
          </div>
          <div className="rounded-2xl border border-secondary-100 dark:border-dark-border overflow-hidden bg-white dark:bg-dark-card">
            <Accordion
              variant="separated"
              className="p-1"
              items={faqItems.map((item) => ({
                value: item.value,
                title: item.title,
                content: item.content,
                icon: <MessageCircle className="h-4 w-4 text-primary-500" />,
              }))}
            />
          </div>
        </motion.section>

        {/* Reviews Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-widest">Reviews</span>
              <h2 className="text-xl font-bold text-secondary-900 dark:text-white mt-1">Customer Reviews</h2>
            </div>
            <div className="flex items-center gap-2 bg-secondary-50 dark:bg-secondary-800/50 px-4 py-2 rounded-xl">
              <Star className="h-5 w-5 text-warning fill-warning" />
              <span className="font-bold text-lg text-secondary-900 dark:text-white">{service.rating}</span>
              <span className="text-secondary-400 text-xs">/ 5.0</span>
            </div>
          </div>

          {reviews.length > 0 ? (
            <div className="space-y-4">
              {(showAllReviews ? reviews : reviews.slice(0, 2)).map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <ReviewCard review={review} />
                </motion.div>
              ))}
              {reviews.length > 2 && (
          <Button variant="ghost" size="sm" onClick={() => setShowAllReviews(!showAllReviews)}>
            {showAllReviews ? 'Show less' : `View all ${reviews.length} reviews`}
            <ChevronUp className={`h-4 w-4 transition-transform ${showAllReviews && 'rotate-180'}`} />
          </Button>
              )}
            </div>
          ) : (
            <EmptyState icon={<Star className="h-8 w-8" />} title="No reviews yet" description="Be the first to review this service." />
          )}
        </motion.section>

        {/* Related Services */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-widest">Related</span>
              <h2 className="text-xl font-bold text-secondary-900 dark:text-white mt-1">You Might Also Like</h2>
            </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/services')}>
            View All <ChevronRight className="h-4 w-4" />
          </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedServices.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                onClick={() => { window.scrollTo(0, 0); navigate(`/services/${s.id}`); }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border shadow-soft hover:shadow-soft-lg transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={s.image_urls?.[0]} alt={s.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-white font-bold text-sm drop-shadow-lg">${s.discounted_price || s.price}</span>
                      <span className="rounded-full bg-white/20 backdrop-blur-sm px-2 py-0.5 text-xs text-white font-medium">{s.duration} min</span>
                    </div>
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-semibold text-secondary-900 dark:text-white text-sm">{s.name}</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Star className="h-3 w-3 text-warning fill-warning" />
                      <span className="text-xs text-secondary-500">{s.rating} ({s.review_count})</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Mobile Floating CTA */}
      <FloatingCart total={service.discounted_price || service.price} onBook={() => navigate(`/booking/${id}`)} />
    </PageTransition>
  );
}
