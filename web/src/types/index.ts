export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar_url?: string;
  role: 'admin' | 'seller' | 'customer';
  is_active: boolean;
  city_id?: string;
  zone_ids?: string[];
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refresh_token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  image_url?: string;
  is_active: boolean;
  display_order: number;
  service_count?: number;
  created_at: string;
}

export interface SubCategory {
  id: string;
  name: string;
  description?: string;
  category_id: string;
  image_url?: string;
  is_active: boolean;
  service_count?: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category_id: string;
  sub_category_id?: string;
  category?: Category;
  sub_category?: SubCategory;
  price: number;
  discounted_price?: number;
  duration: number;
  image_urls: string[];
  tags: string[];
  is_active: boolean;
  rating: number;
  review_count: number;
  booking_count: number;
  created_at: string;
}

export interface ServiceAddOn {
  id: string;
  service_id: string;
  name: string;
  description?: string;
  price: number;
}

export interface Booking {
  id: string;
  booking_code: string;
  service_id: string;
  service?: Service;
  customer_id: string;
  customer?: User;
  employee_id?: string;
  employee?: User;
  status: BookingStatus;
  payment_status: PaymentStatus;
  scheduled_date: string;
  scheduled_time: string;
  address: Address;
  notes?: string;
  add_ons: ServiceAddOn[];
  coupon_code?: string;
  coupon_discount: number;
  subtotal: number;
  tax: number;
  total: number;
  payment_method: string;
  created_at: string;
  updated_at: string;
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'assigned'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type PaymentStatus =
  | 'paid'
  | 'unpaid'
  | 'refunded'
  | 'partially_paid';

export interface Address {
  id: string;
  user_id: string;
  label: string;
  address_line: string;
  city: string;
  zone?: string;
  pincode: string;
  coordinates?: { lat: number; lng: number };
  is_default: boolean;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar_url?: string;
  role: string;
  city_id?: string;
  zone_ids: string[];
  service_ids: string[];
  is_active: boolean;
  is_available: boolean;
  salary?: number;
  commission_percentage?: number;
  total_earnings: number;
  rating: number;
  completed_jobs: number;
  created_at: string;
}

export interface Attendance {
  id: string;
  employee_id: string;
  employee?: Employee;
  date: string;
  clock_in?: string;
  clock_out?: string;
  status: 'present' | 'absent' | 'half_day' | 'leave';
  hours_worked?: number;
}

export interface Salary {
  id: string;
  employee_id: string;
  employee?: Employee;
  month: string;
  base_salary: number;
  commission: number;
  bonus: number;
  deductions: number;
  total: number;
  status: 'pending' | 'paid';
  paid_at?: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  min_order_amount?: number;
  max_discount?: number;
  valid_from: string;
  valid_until: string;
  usage_limit?: number;
  usage_count: number;
  is_active: boolean;
}

export interface Offer {
  id: string;
  name: string;
  description?: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  service_ids?: string[];
  services?: Service[];
  valid_from: string;
  valid_until: string;
  image_url?: string;
  is_active: boolean;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  booking_id: string;
  booking?: Booking;
  customer_id: string;
  customer?: User;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: PaymentStatus;
  paid_at?: string;
  created_at: string;
}

export interface Payment {
  id: string;
  transaction_id: string;
  booking_id?: string;
  customer_id: string;
  customer?: User;
  amount: number;
  method: string;
  status: 'success' | 'failed' | 'pending' | 'refunded';
  created_at: string;
}

export interface WalletTransaction {
  id: string;
  user_id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  reference_id?: string;
  balance_after: number;
  created_at: string;
}

export interface Review {
  id: string;
  booking_id: string;
  customer_id: string;
  customer?: User;
  rating: number;
  comment?: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id?: string;
  title: string;
  body: string;
  type: string;
  is_read: boolean;
  action_url?: string;
  created_at: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  image_url?: string;
  author_id: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category?: string;
  display_order: number;
  is_active: boolean;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  customer_avatar?: string;
  rating: number;
  comment: string;
  service_name?: string;
  is_featured: boolean;
  created_at: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'pending' | 'resolved' | 'closed';
  created_at: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: string[];
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string;
  user?: User;
  action: string;
  module: string;
  details?: string;
  ip_address?: string;
  created_at: string;
}

export interface Settings {
  site_name: string;
  site_description?: string;
  contact_email: string;
  contact_phone?: string;
  booking_lead_time: number;
  max_booking_days: number;
  commission_percentage: number;
  currency: string;
  timezone: string;
  logo_url?: string;
  favicon_url?: string;
}

export interface DashboardStats {
  total_bookings: number;
  total_revenue: number;
  total_customers: number;
  total_employees: number;
  pending_bookings: number;
  completed_bookings: number;
  cancelled_bookings: number;
  revenue_trend: number;
  booking_trend: number;
  customer_trend: number;
}

export interface RevenueChart {
  labels: string[];
  data: number[];
}

export interface Subscription {
  id: string;
  name: string;
  price: number;
  duration_days: number;
  max_bookings?: number;
  features: string[];
  is_active: boolean;
}

export interface City {
  id: string;
  name: string;
  state: string;
  is_active: boolean;
}

export interface Zone {
  id: string;
  name: string;
  city_id: string;
  city?: City;
  pincodes: string[];
  is_active: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}