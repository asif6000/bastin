export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  SELLER: 'seller',
  CUSTOMER: 'customer',
} as const;

export const BOOKING_STATUS = {
  PENDING: 'pending',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  RESCHEDULED: 'rescheduled',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
  PARTIALLY_REFUNDED: 'partially_refunded',
} as const;

export const PAYMENT_METHOD = {
  STRIPE: 'stripe',
  SSLCOMMERZ: 'sslcommerz',
  BKASH: 'bkash',
  NAGAD: 'nagad',
  RAZORPAY: 'razorpay',
  WALLET: 'wallet',
  COD: 'cod',
} as const;

export const EMPLOYEE_ROLE = {
  STAFF: 'staff',
  TECHNICIAN: 'technician',
  DRIVER: 'driver',
  SUPERVISOR: 'supervisor',
} as const;

export const NOTIFICATION_TYPE = {
  PUSH: 'push',
  EMAIL: 'email',
  SMS: 'sms',
} as const;

export const DISCOUNT_TYPE = {
  PERCENTAGE: 'percentage',
  FIXED: 'fixed',
} as const;

export const OFFER_TYPE = {
  DISCOUNT: 'discount',
  BUNDLE: 'bundle',
  SEASONAL: 'seasonal',
  FLASH: 'flash',
} as const;

export const TRANSACTION_TYPE = {
  CREDIT: 'credit',
  DEBIT: 'debit',
} as const;

export const SERVICE_CATEGORIES = [
  'Cleaning',
  'Plumbing',
  'Electrical',
  'Painting',
  'Carpentry',
  'AC Repair',
  'Pest Control',
  'Moving',
  'Gardening',
  'Home Security',
];

export const OTP_PURPOSE = {
  LOGIN: 'login',
  REGISTRATION: 'registration',
  PASSWORD_RESET: 'password_reset',
  PHONE_VERIFY: 'phone_verify',
} as const;

export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late',
  HALF_DAY: 'half_day',
  LEAVE: 'leave',
} as const;

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const ALLOWED_DOC_TYPES = ['application/pdf', 'application/msword'];