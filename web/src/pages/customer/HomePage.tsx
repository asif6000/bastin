import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Search, Star, Shield, Clock, Award, ChevronRight, Sparkles, Zap, Quote, ArrowRight, ChevronLeft, ChevronDown, CheckCircle, TrendingUp, Users, BadgeCheck, Phone, ZapOff, Wind, Gauge, ShieldCheck } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { CategoryCard } from '@/components/shared/CategoryCard';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { OfferCard } from '@/components/shared/OfferCard';
import { ReviewCard } from '@/components/shared/ReviewCard';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/layout/Footer';
import { servicesApi } from '@/api/services.api';
import { miscApi } from '@/api/misc.api';
import type { Category, Service, Offer, Review } from '@/types';

const stats = [
  { icon: Users, value: '5K+', label: 'Happy Customers', desc: 'Served across the city' },
  { icon: BadgeCheck, value: '500+', label: 'Verified Pros', desc: 'Background checked' },
  { icon: TrendingUp, value: '10K+', label: 'Services Done', desc: 'And counting' },
  { icon: Star, value: '4.8', label: 'Avg Rating', desc: 'Customer satisfaction' },
];

const benefits = [
  { icon: ShieldCheck, title: 'Verified Professionals', desc: 'All pros are background checked and vetted' },
  { icon: Zap, title: 'Instant Booking', desc: 'Book a service in under 60 seconds' },
  { icon: Wind, title: 'Same-Day Service', desc: 'Get help when you need it most' },
  { icon: Gauge, title: 'Satisfaction Guaranteed', desc: '100% money-back if not satisfied' },
];

const searchWords = ['AC Repair', 'Plumbing', 'Electrical', 'Cleaning', 'Painting'];

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            background: `rgba(255, 255, 255, ${0.1 + Math.random() * 0.3})`,
          }}
          animate={{
            y: [0, -(20 + Math.random() * 40), 0],
            x: [0, (Math.random() - 0.5) * 30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5 + Math.random(), 1],
          }}
          transition={{
            duration: 4 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function GlowOrb({ className, color = 'primary' }: { className?: string; color?: string }) {
  return (
    <motion.div
      className={cn('absolute rounded-full blur-3xl pointer-events-none', className)}
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.2, 0.4, 0.2],
        rotate: [0, 360],
      }}
      transition={{
        duration: 8 + Math.random() * 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

function CountUp({ value, suffix = '' }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const num = parseInt(value.replace(/[^0-9]/g, ''));
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || !num) return;
    const duration = 2000;
    const steps = 60;
    const increment = num / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, num]);

  return (
    <span ref={ref}>
      {isInView ? count : 0}{suffix}
    </span>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [servicesVisible, setServicesVisible] = useState(4);
  const { scrollYProgress } = useScroll();
  const servicesRef = useRef<HTMLDivElement>(null);
  const offersRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const servicesInView = useInView(servicesRef, { once: true, margin: '-100px' });
  const offersInView = useInView(offersRef, { once: true, margin: '-100px' });
  const reviewsInView = useInView(reviewsRef, { once: true, margin: '-100px' });

  const heroParallax = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0.6]);

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % searchWords.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => servicesApi.getCategories({ limit: '10' }),
    staleTime: 5 * 60 * 1000,
  });

  const { data: servicesData } = useQuery({
    queryKey: ['services', 'popular'],
    queryFn: () => servicesApi.getServices({ limit: '8', isPopular: 'true' }),
    staleTime: 5 * 60 * 1000,
  });

  const { data: offersData } = useQuery({
    queryKey: ['offers', 'active'],
    queryFn: () => miscApi.getOffers({ limit: '5' }),
    staleTime: 5 * 60 * 1000,
  });

  const { data: reviewsData } = useQuery({
    queryKey: ['reviews'],
    queryFn: () => miscApi.getReviews({ limit: '10' }),
    staleTime: 5 * 60 * 1000,
  });

  const categories: Category[] = categoriesData?.data || [];
  const popularServices: Service[] = servicesData?.data || [];
  const offers: Offer[] = offersData?.data || [];
  const reviews: Review[] = reviewsData?.data || [];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[700px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-400/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-400/10 via-transparent to-transparent" />
        <GlowOrb className="h-[500px] w-[500px] bg-primary-400 -top-40 -right-40 opacity-30" />
        <GlowOrb className="h-[400px] w-[400px] bg-accent-400 -bottom-40 -left-40 opacity-20" />
        <GlowOrb className="h-[300px] w-[300px] bg-warning/20 top-1/2 left-1/3 opacity-20" />
        <FloatingParticles />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg dark:from-dark-bg to-transparent" />

        <motion.div
          style={{ y: heroParallax, opacity: heroOpacity }}
          className="relative w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm mb-6 shadow-lg"
            >
              <Sparkles className="h-4 w-4 text-warning" />
              <span>Trusted by 5,000+ happy customers</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span className="text-white/60">Dubai #1 Home Service</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-[1.05] mb-6 tracking-tight">
              Premium Home
              <br />
              <span className="bg-gradient-to-r from-primary-200 via-warning to-accent-300 bg-clip-text text-transparent bg-[length:200%] animate-gradient drop-shadow-lg">
                Services
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Book trusted professionals for all your home service needs.
              <br className="hidden sm:block" /> Quality service, guaranteed.
            </p>

            <div className="relative max-w-2xl mx-auto mb-10">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && navigate(`/services?search=${searchQuery}`)}
                  placeholder={`Search "${searchWords[wordIndex]}"`}
                  className="w-full rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 py-4 pl-14 pr-36 text-white placeholder:text-white/40 text-base focus:outline-none focus:ring-2 focus:ring-primary-400/50 transition-all shadow-xl shadow-black/5"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <motion.div
                    key={wordIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="hidden sm:block text-xs text-white/30"
                  >
                    <AnimatePresence mode="wait">
                      <motion.span key={wordIndex} className="block text-right">
                        {searchWords[wordIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => navigate(`/services?search=${searchQuery}`)}
                      className="bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-400 hover:to-accent-400 text-white shadow-lg shadow-primary-500/25 rounded-xl"
                      size="sm"
                    >
                      <Search className="h-4 w-4 mr-1.5" />
                      Search
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center justify-center gap-6 text-white/50 text-sm flex-wrap"
            >
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <ShieldCheck className="h-4 w-4 text-accent-400" /> Verified Pros
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <Zap className="h-4 w-4 text-warning" /> Instant Booking
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <CheckCircle className="h-4 w-4 text-accent-400" /> Money-back Guarantee
              </span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="h-6 w-6 text-white/30" />
        </motion.div>
      </section>

      {/* Benefits Strip */}
      <section className="relative -mt-16 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group p-4 sm:p-5 rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border shadow-soft hover:shadow-soft-lg transition-all duration-300"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-500/10 dark:to-accent-500/10 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-secondary-900 dark:text-white truncate">{benefit.title}</h3>
                  <p className="text-[10px] sm:text-xs text-secondary-400 truncate">{benefit.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative text-center p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border shadow-soft hover:shadow-soft-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary-50/50 to-transparent dark:from-primary-500/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className="relative mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20"
              >
                <stat.icon className="h-6 w-6" />
              </motion.div>
              <p className="relative text-3xl sm:text-4xl font-black text-secondary-900 dark:text-white">
                <CountUp value={stat.value} suffix={stat.value.includes('K') ? '+' : ''} />
              </p>
              <p className="relative text-sm font-semibold text-secondary-700 dark:text-secondary-300 mt-1">
                {stat.label}
              </p>
              <p className="relative text-xs text-secondary-400 mt-0.5">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Services */}
      {popularServices.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-500/10 dark:to-accent-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-4 border border-primary-200/50 dark:border-primary-500/20 shadow-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Trending Now</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 dark:text-white mb-3">
              Most Popular Services
            </h2>
            <p className="text-sm text-secondary-400 max-w-lg mx-auto">
              Discover the most booked home services this month
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {popularServices.slice(0, 4).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => navigate(`/services/${service.id}`)}
                className="group cursor-pointer"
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
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-danger to-warning text-white text-[10px] font-bold shadow-lg">
                          <TrendingUp className="h-3 w-3" />
                          {Math.round((1 - service.discounted_price / service.price) * 100)}% OFF
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-sm leading-tight drop-shadow-lg">
                        {service.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/30 backdrop-blur-sm">
                          <Star className="h-3 w-3 text-warning fill-warning" />
                          <span className="text-xs text-white/90 font-medium">{service.rating}</span>
                          <span className="text-xs text-white/60">({service.review_count})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {service.discounted_price ? (
                        <>
                          <span className="text-xs text-secondary-400 line-through">${service.price}</span>
                          <span className="text-sm font-bold text-primary-600 dark:text-primary-400">${service.discounted_price}</span>
                        </>
                      ) : (
                        <span className="text-sm font-bold text-secondary-900 dark:text-white">${service.price}</span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-primary-600 dark:text-primary-400 group-hover:underline decoration-primary-500">
                      Book Now
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="bg-gradient-to-b from-secondary-50/50 to-white dark:from-secondary-900/20 dark:to-dark-card/20 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-10"
            >
              <div>
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-widest flex items-center gap-2"
                >
                  <span className="h-px w-6 bg-primary-500" />
                  Categories
                </motion.span>
                <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-white mt-2">
                  What We Offer
                </h2>
                <p className="text-sm text-secondary-400 mt-1">
                  Explore our wide range of professional services
                </p>
              </div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/categories')}
                  className="hidden sm:flex gap-1"
                >
                  Browse All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.div>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {categories.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <CategoryCard category={cat} index={i} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Services Section */}
      <section ref={servicesRef} className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between mb-10"
          >
            <div>
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-widest flex items-center gap-2"
              >
                <span className="h-px w-6 bg-accent-500" />
                Services
              </motion.span>
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-white mt-2">
                Most Popular Services
              </h2>
              <p className="text-sm text-secondary-400 mt-1">
                Handpicked services our customers love
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/services')}
                className="hidden sm:flex gap-1"
              >
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
          {popularServices.length > 0 ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {popularServices.slice(0, servicesVisible).map((service, i) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <ServiceCard service={service} index={i} />
                  </motion.div>
                ))}
              </motion.div>
              {servicesVisible < popularServices.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center mt-10"
                >
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="outline"
                      onClick={() => setServicesVisible(popularServices.length)}
                      className="group rounded-xl"
                    >
                      Show All Services
                      <ChevronDown className="h-4 w-4 ml-2 group-hover:translate-y-0.5 transition-transform" />
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </>
          ) : (
            <p className="text-center text-secondary-400 py-12">Loading services...</p>
          )}
        </div>
      </section>

      {/* Offers Section */}
      {offers.length > 0 && (
        <section ref={offersRef} className="bg-gradient-to-b from-secondary-50/50 to-white dark:from-secondary-900/20 dark:to-dark-card/20 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-warning/10 to-danger/10 text-warning text-sm font-medium mb-4 border border-warning/20"
              >
                <Zap className="h-4 w-4" />
                <span>Limited Time Offers</span>
              </motion.div>
              <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 dark:text-white mb-3">
                Special Offers & Deals
              </h2>
              <p className="text-sm text-secondary-400 max-w-md mx-auto">
                Exclusive discounts to help you save on every service
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={offersInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {offers.map((offer) => (
                  <motion.div key={offer.id} whileHover={{ scale: 1.02 }}>
                    <OfferCard offer={offer} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <section ref={reviewsRef} className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-500/10 dark:to-accent-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-4 border border-primary-200/50 dark:border-primary-500/20"
              >
                <Quote className="h-4 w-4" />
                <span>What Our Customers Say</span>
              </motion.div>
              <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 dark:text-white mb-3">
                Trusted by Thousands
              </h2>
              <p className="text-sm text-secondary-400 max-w-md mx-auto">
                Real reviews from real customers
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={reviewsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {reviews.slice(0, 3).map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-center mt-10"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  onClick={() => navigate('/reviews')}
                  className="group rounded-xl"
                >
                  Read All Reviews
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 py-24 sm:py-32">
        <GlowOrb className="h-[600px] w-[600px] bg-primary-400 -top-60 -right-60 opacity-20" />
        <GlowOrb className="h-[400px] w-[400px] bg-accent-400 -bottom-40 -left-40 opacity-15" />
        <GlowOrb className="h-64 w-64 bg-warning/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
        <FloatingParticles />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg dark:from-dark-bg to-transparent" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-left"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm mb-6"
              >
                <Sparkles className="h-4 w-4 text-warning" />
                <span>Join 5,000+ Happy Customers</span>
              </motion.div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
                Ready to Get <br />
                <span className="bg-gradient-to-r from-warning to-accent-300 bg-clip-text text-transparent">Started?</span>
              </h2>
              <p className="text-lg text-white/70 mb-8 max-w-md leading-relaxed">
                Join thousands of happy customers who trust HomeServ for their home service needs. Quality service, guaranteed.
              </p>

              <div className="space-y-3 mb-10">
                {[
                  { icon: CheckCircle, text: 'Free cancellation within 2 hours' },
                  { icon: CheckCircle, text: 'Background-checked professionals' },
                  { icon: CheckCircle, text: '100% satisfaction guarantee' },
                  { icon: CheckCircle, text: '24/7 customer support' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-3 text-white/80"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500/20">
                      <item.icon className="h-4 w-4 text-accent-400" />
                    </div>
                    <span className="text-sm">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => navigate('/services')}
                    size="lg"
                    className="bg-white text-primary-700 hover:bg-white/90 shadow-2xl shadow-primary-500/30 group text-base px-8 rounded-xl"
                  >
                    Explore Services
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('/contact')}
                    className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-base px-8 rounded-xl"
                  >
                    <Phone className="h-5 w-5 mr-2" />
                    Contact Us
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: '5K+', label: 'Happy Customers', desc: 'Across Dubai' },
                { value: '500+', label: 'Verified Pros', desc: 'Background checked' },
                { value: '10K+', label: 'Services Done', desc: 'And counting' },
                { value: '4.8', label: 'Avg Rating', desc: 'Customer satisfaction' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-5 sm:p-6 text-center hover:bg-white/15 transition-all"
                >
                  <p className="text-3xl sm:text-4xl font-black text-white mb-1">{stat.value}</p>
                  <p className="text-sm font-semibold text-white/90">{stat.label}</p>
                  <p className="text-xs text-white/50 mt-0.5">{stat.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
