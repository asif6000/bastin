export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.homehero.com/v1';
export const WS_URL = process.env.EXPO_PUBLIC_WS_URL || 'wss://api.homehero.com/ws';
export const GOOGLE_MAPS_IOS_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_IOS_KEY || '';
export const GOOGLE_MAPS_ANDROID_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_KEY || '';

export const APP_NAME = 'HomeHero';
export const APP_VERSION = '1.0.0';
export const SUPPORT_EMAIL = 'support@homehero.com';
export const SUPPORT_PHONE = '+1-800-HOMEHERO';
export const WEBSITE = 'https://homehero.com';

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  SERVICES_LIMIT: 15,
  BOOKINGS_LIMIT: 10,
  NOTIFICATIONS_LIMIT: 25,
  TRANSACTIONS_LIMIT: 20,
  REVIEWS_LIMIT: 10,
  CHAT_MESSAGES_LIMIT: 50,
} as const;

export const OTP_LENGTH = 6;
export const OTP_RESEND_TIMEOUT = 30;
export const PASSWORD_MIN_LENGTH = 8;
export const MAX_ADD_ON_QUANTITY = 5;

export const PAYMENT_METHODS = [
  { id: 'wallet', label: 'Wallet', icon: 'wallet' },
  { id: 'upi', label: 'UPI', icon: 'qrcode' },
  { id: 'card', label: 'Card', icon: 'credit-card' },
  { id: 'netbanking', label: 'Net Banking', icon: 'bank' },
  { id: 'cash', label: 'Cash', icon: 'cash' },
] as const;

export const BOOKING_STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'warning', icon: 'clock-outline' },
  confirmed: { label: 'Confirmed', color: 'info', icon: 'check-circle-outline' },
  assigned: { label: 'Assigned', color: 'info', icon: 'account-check-outline' },
  on_the_way: { label: 'On The Way', color: 'info', icon: 'truck-fast-outline' },
  in_progress: { label: 'In Progress', color: 'primary', icon: 'progress-clock' },
  completed: { label: 'Completed', color: 'success', icon: 'check-circle' },
  cancelled: { label: 'Cancelled', color: 'error', icon: 'close-circle' },
  rescheduled: { label: 'Rescheduled', color: 'warning', icon: 'calendar-edit' },
} as const;

export const TRACKING_STATUS_CONFIG = {
  accepted: { label: 'Accepted', step: 1 },
  on_the_way: { label: 'On The Way', step: 2 },
  arrived: { label: 'Arrived', step: 3 },
  in_progress: { label: 'In Progress', step: 4 },
  completed: { label: 'Completed', step: 5 },
} as const;

export const SORT_OPTIONS = [
  { id: 'popularity', label: 'Popular' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'price_low', label: 'Price: Low to High' },
  { id: 'price_high', label: 'Price: High to Low' },
] as const;

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'es', label: 'Español' },
] as const;