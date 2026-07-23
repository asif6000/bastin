export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  emailVerified: boolean;
  phoneVerified: boolean;
  isOnboarded: boolean;
  referralCode: string;
  referredBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  userId: string;
  label: string;
  type: 'home' | 'work' | 'other';
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
  instructions?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  description: string;
  serviceCount: number;
  isActive: boolean;
  sortOrder: number;
}

export interface Service {
  id: string;
  categoryId: string;
  category: Category;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  basePrice: number;
  discountedPrice?: number;
  discountPercentage?: number;
  duration: number;
  images: string[];
  thumbnail: string;
  rating: number;
  reviewCount: number;
  bookingCount: number;
  isActive: boolean;
  isPopular: boolean;
  isFeatured: boolean;
  isOnOffer: boolean;
  includes: string[];
  excludes: string[];
  addOns: AddOn[];
  faqs: FAQ[];
  warranty?: string;
  createdAt: string;
}

export interface AddOn {
  id: string;
  serviceId: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  icon: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  service: Service;
  addressId: string;
  address: Address;
  status: BookingStatus;
  scheduledDate: string;
  scheduledTime: string;
  startTime?: string;
  endTime?: string;
  basePrice: number;
  addOns: BookingAddOn[];
  addOnsTotal: number;
  couponId?: string;
  couponDiscount: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  paymentMethod?: PaymentMethod;
  paymentStatus: PaymentStatus;
  notes?: string;
  cancellationReason?: string;
  cancellationFee?: number;
  technicianNotes?: string;
  tracking?: TrackingInfo;
  review?: Review;
  invoiceId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingAddOn {
  id: string;
  addOnId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface TrackingInfo {
  bookingId: string;
  technicianName: string;
  technicianPhone: string;
  technicianAvatar?: string;
  technicianRating: number;
  eta: number;
  status: TrackingStatus;
  currentLocation: {
    latitude: number;
    longitude: number;
  };
  updatedAt: string;
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'assigned'
  | 'in_progress'
  | 'on_the_way'
  | 'completed'
  | 'cancelled'
  | 'rescheduled';

export type TrackingStatus =
  | 'accepted'
  | 'on_the_way'
  | 'arrived'
  | 'in_progress'
  | 'completed';

export type PaymentMethod = 'card' | 'upi' | 'wallet' | 'cash' | 'netbanking';

export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'refunded' | 'failed';

export interface Review {
  id: string;
  bookingId: string;
  userId: string;
  rating: number;
  title: string;
  comment: string;
  images: string[];
  technicianRating: number;
  punctualityRating: number;
  qualityRating: number;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
  applicableServices?: string[];
  applicableCategories?: string[];
}

export interface Invoice {
  id: string;
  bookingId: string;
  userId: string;
  invoiceNumber: string;
  serviceName: string;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paidAmount: number;
  balance: number;
  status: 'paid' | 'unpaid' | 'partial' | 'refunded';
  dueDate: string;
  paidAt?: string;
  paymentMethod?: PaymentMethod;
  qrCode?: string;
  createdAt: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  data?: Record<string, string>;
  isRead: boolean;
  createdAt: string;
}

export type NotificationType =
  | 'booking_confirmed'
  | 'booking_reminder'
  | 'technician_assigned'
  | 'technician_on_the_way'
  | 'service_completed'
  | 'payment_received'
  | 'promo_offer'
  | 'system'
  | 'review_request';

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  lifetimeEarnings: number;
  transactions: WalletTransaction[];
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  referenceId?: string;
  balanceAfter: number;
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  image: string;
  bannerImage: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  code: string;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  applicableServices?: string[];
  termsAndConditions: string;
}

export interface ChatMessage {
  id: string;
  bookingId: string;
  senderId: string;
  senderType: 'user' | 'technician' | 'support';
  message: string;
  type: 'text' | 'image' | 'system';
  isRead: boolean;
  createdAt: string;
}

export interface ChatRoom {
  id: string;
  bookingId: string;
  participants: string[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  updatedAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  referralCode?: string;
}

export interface OTPRequest {
  phone?: string;
  email?: string;
}

export interface OTPVerifyRequest {
  phone?: string;
  email?: string;
  otp: string;
}

export interface ForgetPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface CreateBookingRequest {
  serviceId: string;
  addressId: string;
  scheduledDate: string;
  scheduledTime: string;
  addOns: { addOnId: string; quantity: number }[];
  couponCode?: string;
  notes?: string;
  paymentMethod: PaymentMethod;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  avatar?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface SubmitReviewRequest {
  bookingId: string;
  rating: number;
  title: string;
  comment: string;
  technicianRating: number;
  punctualityRating: number;
  qualityRating: number;
  images?: string[];
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: User;
}

export interface LocationCoords {
  latitude: number;
  longitude: number;
}

export interface SearchParams {
  query?: string;
  categoryId?: string;
  sortBy?: 'rating' | 'price_low' | 'price_high' | 'popularity';
  page?: number;
  limit?: number;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppSettings {
  darkMode: ThemeMode;
  language: string;
  notificationsEnabled: boolean;
  promotionalNotifications: boolean;
  serviceReminders: boolean;
  locationEnabled: boolean;
  hapticEnabled: boolean;
}