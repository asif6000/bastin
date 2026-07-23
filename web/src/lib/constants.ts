export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  OTP: '/otp',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Customer
  SERVICES: '/services',
  CATEGORIES: '/categories',
  SERVICE_DETAILS: '/services/:id',
  BOOKING: '/booking/:serviceId',
  CHECKOUT: '/checkout/:bookingId',
  BOOKING_CONFIRMATION: '/booking-confirmation/:id',
  TRACK_BOOKING: '/track/:id',
  BOOKING_HISTORY: '/bookings',
  BOOKING_DETAILS: '/bookings/:id',
  INVOICES: '/invoices',
  WALLET: '/wallet',
  COUPONS: '/coupons',
  NOTIFICATIONS: '/notifications',
  WISHLIST: '/wishlist',
  REVIEWS: '/reviews',
  SUPPORT: '/support',
  PROFILE: '/profile',
  SETTINGS: '/settings',

  // Seller
  SELLER: {
    DASHBOARD: '/seller',
    CALENDAR: '/seller/calendar',
    BOOKINGS: '/seller/bookings',
    BOOKING_DETAILS: '/seller/bookings/:id',
    EARNINGS: '/seller/earnings',
    WALLET: '/seller/wallet',
    WITHDRAW: '/seller/withdraw',
    MESSAGES: '/seller/messages',
    ROUTE: '/seller/route',
    PROFILE: '/seller/profile',
    SETTINGS: '/seller/settings',
  },

  // Admin
  ADMIN: {
    DASHBOARD: '/admin',
    CATEGORIES: '/admin/categories',
    SUB_CATEGORIES: '/admin/sub-categories',
    SERVICES: '/admin/services',
    BOOKINGS: '/admin/bookings',
    BOOKING_DETAILS: '/admin/bookings/:id',
    NEW_BOOKING: '/admin/bookings/new',
    CUSTOMERS: '/admin/customers',
    CUSTOMER_DETAILS: '/admin/customers/:id',
    EMPLOYEES: '/admin/employees',
    EMPLOYEE_DETAILS: '/admin/employees/:id',
    ATTENDANCE: '/admin/employees/attendance',
    SALARY: '/admin/employees/salary',
    CITIES: '/admin/cities',
    ZONES: '/admin/zones',
    COVERAGE: '/admin/coverage',
    COUPONS: '/admin/coupons',
    OFFERS: '/admin/offers',
    SUBSCRIPTIONS: '/admin/subscriptions',
    WALLET: '/admin/wallet',
    PAYMENTS: '/admin/payments',
    REPORTS: '/admin/reports',
    INVOICES: '/admin/invoices',
    REVIEWS: '/admin/reviews',
    NOTIFICATIONS: '/admin/notifications',
    BLOGS: '/admin/blogs',
    FAQ: '/admin/faq',
    TESTIMONIALS: '/admin/testimonials',
    CONTACTS: '/admin/contacts',
    ROLES: '/admin/roles',
    ACTIVITY_LOGS: '/admin/logs',
    SETTINGS: '/admin/settings',
  },
} as const;

export const BOOKING_STATUSES = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const PAYMENT_STATUSES = {
  PAID: 'paid',
  UNPAID: 'unpaid',
  REFUNDED: 'refunded',
  PARTIALLY_PAID: 'partially_paid',
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  SELLER: 'seller',
  CUSTOMER: 'customer',
} as const;

export const PAYMENT_METHODS = {
  CARD: 'card',
  UPI: 'upi',
  WALLET: 'wallet',
  CASH: 'cash',
  NET_BANKING: 'net_banking',
} as const;

export const COLORS = {
  primary: '#2563EB',
  secondary: '#0F172A',
  accent: '#10B981',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#06B6D4',
  chart: ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#06B6D4', '#8B5CF6', '#EC4899', '#F97316'],
};