import { useState, useEffect, useRef } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useThemeStore } from '@/store/themeStore';
import { servicesApi } from '@/api/services.api';
import { useQuery } from '@tanstack/react-query';
import {
  Search, ShoppingCart, Heart, User, LogOut, Settings, ChevronDown,
  Menu, X, Sparkles, Home, Grid3X3, Percent, Sun, Moon, Bell,
  Package, Wrench, PaintBucket, Plug, Wind, Droplets, Bug, Armchair, Refrigerator
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Category } from '@/types';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'ac-refrigeration': Wind,
  'electrical': Plug,
  'plumbing': Droplets,
  'cleaning': Sparkles,
  'painting': PaintBucket,
  'pest-control': Bug,
  'home-appliances': Refrigerator,
  'carpentry': Armchair,
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const cartCount = useCartStore((s) => s.getItemCount());
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const navigate = useNavigate();
  const location = useLocation();
  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const catTimeout = useRef<ReturnType<typeof setTimeout>>();

  const { data: categoriesData } = useQuery({
    queryKey: ['categories', 'nav'],
    queryFn: () => servicesApi.getCategories({ limit: '10' }),
    staleTime: 10 * 60 * 1000,
  });
  const categories: Category[] = categoriesData?.data || [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setProfileOpen(false); setSearchOpen(false); setCategoriesOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const navClass = scrolled
    ? 'bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm'
    : 'bg-transparent border-b border-transparent';

  const textClass = scrolled ? 'text-gray-900 dark:text-white' : 'text-white';
  const mutedClass = scrolled ? 'text-gray-500 dark:text-gray-400' : 'text-white/70';
  const hoverBg = scrolled ? 'hover:bg-gray-100 dark:hover:bg-gray-800' : 'hover:bg-white/10';

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-500 ${navClass}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <RouterLink to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
              scrolled
                ? 'bg-gradient-to-br from-blue-600 to-emerald-500 shadow-lg shadow-blue-500/25'
                : 'bg-white/15 backdrop-blur-sm shadow-lg shadow-black/5'
            } group-hover:scale-105 group-hover:shadow-xl`}>
              <Home className="h-5 w-5 text-white" />
            </div>
            <span className={`text-lg font-bold tracking-tight transition-colors duration-300 ${textClass}`}>
              HomeServ
            </span>
          </RouterLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onMouseEnter={() => { clearTimeout(catTimeout.current); setCategoriesOpen(true); }}
              onMouseLeave={() => { catTimeout.current = setTimeout(() => setCategoriesOpen(false), 200); }}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${mutedClass} ${hoverBg}`}
            >
              <Grid3X3 className="h-4 w-4" />
              Categories
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${categoriesOpen ? 'rotate-180' : ''}`} />
              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {categoriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    onMouseEnter={() => { clearTimeout(catTimeout.current); setCategoriesOpen(true); }}
                    onMouseLeave={() => { catTimeout.current = setTimeout(() => setCategoriesOpen(false), 200); }}
                    className="absolute top-full left-0 mt-2 w-64 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 shadow-2xl shadow-black/5 backdrop-blur-2xl overflow-hidden"
                  >
                    <div className="p-2 grid grid-cols-2 gap-1">
                      {categories.map((cat) => {
                        const Icon = categoryIcons[cat.slug || ''] || Grid3X3;
                        return (
                          <RouterLink
                            key={cat.id}
                            to={`/services?category=${cat.id}`}
                            onClick={() => setCategoriesOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-all duration-150"
                          >
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-blue-500/10 dark:to-emerald-500/10">
                              <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                            </div>
                            {cat.name}
                          </RouterLink>
                        );
                      })}
                    </div>
                    <div className="border-t border-gray-100 dark:border-gray-800 px-3 py-2.5">
                      <RouterLink
                        to="/categories"
                        onClick={() => setCategoriesOpen(false)}
                        className="flex items-center justify-between text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        Browse all categories
                        <ChevronDown className="h-3 w-3 -rotate-90" />
                      </RouterLink>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <RouterLink to="/services" className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${location.pathname === '/services' ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10' : mutedClass + ' ' + hoverBg}`}>
              Services
            </RouterLink>
            <RouterLink to="/offers" className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${mutedClass} ${hoverBg}`}>
              <Percent className="h-4 w-4" />
              Offers
            </RouterLink>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-1">
            {/* Search Toggle */}
            <button
              onClick={() => { setSearchOpen(!searchOpen); setTimeout(() => searchRef.current?.focus(), 100); }}
              className={`flex items-center gap-2 rounded-xl transition-all duration-200 ${searchOpen ? 'bg-gray-100 dark:bg-gray-800 w-48 md:w-56 ring-2 ring-blue-500/20' : `${mutedClass} ${hoverBg} w-10 justify-center`}`}
            >
              <Search className="h-4 w-4 shrink-0" />
              <AnimatePresence>
                {searchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 'auto', opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    onSubmit={handleSearch}
                    className="overflow-hidden"
                  >
                    <input
                      ref={searchRef}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search services..."
                      className="bg-transparent border-none outline-none text-sm text-gray-900 dark:text-white placeholder:text-gray-400 w-28 md:w-40"
                      onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                    />
                  </motion.form>
                )}
              </AnimatePresence>
            </button>

            {/* Theme Toggle */}
            <button onClick={toggleTheme} className={`flex items-center justify-center h-9 w-9 rounded-xl transition-all duration-200 ${mutedClass} ${hoverBg}`}>
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {isAuthenticated ? (
              <>
                <RouterLink to="/wishlist" className={`hidden sm:flex items-center justify-center h-9 w-9 rounded-xl transition-all duration-200 ${mutedClass} ${hoverBg}`}>
                  <Heart className="h-4 w-4" />
                </RouterLink>
                <RouterLink to="/notifications" className={`hidden sm:flex items-center justify-center h-9 w-9 rounded-xl transition-all duration-200 relative ${mutedClass} ${hoverBg}`}>
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-900" />
                </RouterLink>
                <RouterLink to="/cart" className={`flex items-center justify-center h-9 w-9 rounded-xl transition-all duration-200 relative ${mutedClass} ${hoverBg}`}>
                  <ShoppingCart className="h-4 w-4" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-900">
                      {cartCount}
                    </span>
                  )}
                </RouterLink>

                {/* Profile */}
                <div ref={profileRef} className="relative hidden sm:block">
                  <button onClick={() => setProfileOpen(!profileOpen)} className={`flex items-center gap-2 p-1 rounded-xl transition-all duration-200 ${hoverBg}`}>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 text-sm font-bold text-white shadow-md shadow-blue-500/20">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                    <span className={`hidden md:block text-sm font-medium ${textClass}`}>{user?.name}</span>
                    <ChevronDown className={`hidden md:block h-3.5 w-3.5 transition-transform duration-200 ${mutedClass} ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 shadow-2xl shadow-black/5 backdrop-blur-2xl overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{user?.email}</p>
                        </div>
                        <div className="p-1.5">
                          <button onClick={() => { setProfileOpen(false); navigate('/profile'); }} className="flex w-full items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <User className="h-4 w-4" /> Profile
                          </button>
                          <button onClick={() => { setProfileOpen(false); navigate('/bookings'); }} className="flex w-full items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <Package className="h-4 w-4" /> My Bookings
                          </button>
                          <button onClick={() => { setProfileOpen(false); navigate('/settings'); }} className="flex w-full items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <Settings className="h-4 w-4" /> Settings
                          </button>
                        </div>
                        <div className="border-t border-gray-100 dark:border-gray-800 p-1.5">
                          <button onClick={handleLogout} className="flex w-full items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                            <LogOut className="h-4 w-4" /> Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <button onClick={() => navigate('/login')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${mutedClass} ${hoverBg}`}>
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                    scrolled
                      ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02]'
                      : 'bg-white/15 backdrop-blur-sm text-white border border-white/20 hover:bg-white/25 hover:scale-[1.02]'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Sign Up
                </button>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className={`flex lg:hidden items-center justify-center h-9 w-9 rounded-xl transition-all duration-200 ${mutedClass} ${hoverBg}`}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-gray-200/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl lg:hidden"
          >
            <div className="px-4 py-3 space-y-1">
              <form onSubmit={handleSearch} className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 mb-2">
                <Search className="h-4 w-4 text-gray-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services..."
                  className="bg-transparent border-none outline-none text-sm flex-1 text-gray-900 dark:text-white placeholder:text-gray-400"
                />
              </form>
              <RouterLink to="/services" className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" onClick={() => setMobileOpen(false)}>
                <Wrench className="h-4 w-4 text-blue-500" /> Services
              </RouterLink>
              <RouterLink to="/categories" className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" onClick={() => setMobileOpen(false)}>
                <Grid3X3 className="h-4 w-4 text-emerald-500" /> Categories
              </RouterLink>
              <RouterLink to="/offers" className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" onClick={() => setMobileOpen(false)}>
                <Percent className="h-4 w-4 text-amber-500" /> Offers
              </RouterLink>
              {isAuthenticated ? (
                <>
                  <div className="border-t border-gray-100 dark:border-gray-800 pt-2 mt-2" />
                  <RouterLink to="/bookings" className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" onClick={() => setMobileOpen(false)}>
                    <Package className="h-4 w-4 text-blue-500" /> My Bookings
                  </RouterLink>
                  <RouterLink to="/wishlist" className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" onClick={() => setMobileOpen(false)}>
                    <Heart className="h-4 w-4 text-red-500" /> Wishlist
                  </RouterLink>
                  <RouterLink to="/cart" className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" onClick={() => setMobileOpen(false)}>
                    <ShoppingCart className="h-4 w-4 text-emerald-500" /> Cart {cartCount > 0 && `(${cartCount})`}
                  </RouterLink>
                  <button onClick={handleLogout} className="flex w-full items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                    <LogOut className="h-4 w-4" /> Sign Out
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2 border-t border-gray-100 dark:border-gray-800 mt-2">
                  <button onClick={() => { setMobileOpen(false); navigate('/login'); }} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    Sign In
                  </button>
                  <button onClick={() => { setMobileOpen(false); navigate('/register'); }} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-emerald-500 shadow-lg shadow-blue-500/25 hover:shadow-xl transition-all">
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}