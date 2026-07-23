import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number').max(15),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const otpSchema = z.object({
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email'),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const serviceSchema = z.object({
  name: z.string().min(2, 'Service name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category_id: z.string().min(1, 'Category is required'),
  sub_category_id: z.string().optional(),
  price: z.coerce.number().min(0, 'Price must be positive'),
  discounted_price: z.coerce.number().min(0).optional(),
  duration: z.coerce.number().min(15, 'Duration must be at least 15 minutes'),
  is_active: z.boolean().default(true),
  image_urls: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
});

export const categorySchema = z.object({
  name: z.string().min(2, 'Category name is required'),
  description: z.string().min(5).optional(),
  icon: z.string().optional(),
  image_url: z.string().optional(),
  is_active: z.boolean().default(true),
  display_order: z.coerce.number().min(0).optional(),
});

export const bookingSchema = z.object({
  service_id: z.string().min(1, 'Service is required'),
  customer_id: z.string().optional(),
  scheduled_date: z.string().min(1, 'Date is required'),
  scheduled_time: z.string().min(1, 'Time slot is required'),
  address_id: z.string().min(1, 'Address is required'),
  notes: z.string().optional(),
  add_on_ids: z.array(z.string()).optional(),
  coupon_code: z.string().optional(),
  payment_method: z.string().min(1, 'Payment method is required'),
});

export const employeeSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone is required'),
  role: z.string().min(1, 'Role is required'),
  city_id: z.string().optional(),
  zone_ids: z.array(z.string()).optional(),
  service_ids: z.array(z.string()).optional(),
  is_active: z.boolean().default(true),
  salary: z.coerce.number().min(0).optional(),
  commission_percentage: z.coerce.number().min(0).max(100).optional(),
});

export const couponSchema = z.object({
  code: z.string().min(3, 'Coupon code must be at least 3 characters'),
  type: z.enum(['percentage', 'fixed']),
  value: z.coerce.number().min(0, 'Value must be positive'),
  min_order_amount: z.coerce.number().min(0).optional(),
  max_discount: z.coerce.number().min(0).optional(),
  valid_from: z.string().min(1, 'Start date is required'),
  valid_until: z.string().min(1, 'End date is required'),
  usage_limit: z.coerce.number().min(1).optional(),
  is_active: z.boolean().default(true),
});

export const offerSchema = z.object({
  name: z.string().min(2, 'Offer name is required'),
  description: z.string().min(5).optional(),
  discount_type: z.enum(['percentage', 'fixed']),
  discount_value: z.coerce.number().min(0, 'Value must be positive'),
  service_ids: z.array(z.string()).optional(),
  valid_from: z.string().min(1, 'Start date is required'),
  valid_until: z.string().min(1, 'End date is required'),
  is_active: z.boolean().default(true),
  image_url: z.string().optional(),
});

export const addressSchema = z.object({
  label: z.string().min(1, 'Label is required'),
  address_line: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  zone: z.string().optional(),
  pincode: z.string().min(5, 'Valid pincode is required'),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }).optional(),
  is_default: z.boolean().default(false),
});

export const profileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10).optional(),
  avatar_url: z.string().optional(),
});

export const walletAddSchema = z.object({
  amount: z.coerce.number().min(100, 'Minimum amount is 100'),
  payment_method: z.string().min(1, 'Payment method is required'),
});

export const reviewSchema = z.object({
  booking_id: z.string().min(1),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, 'Review must be at least 10 characters').optional(),
});

export const notificationSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  body: z.string().min(5, 'Message is required'),
  type: z.enum(['all', 'customers', 'employees', 'specific']),
  target_ids: z.array(z.string()).optional(),
  send_push: z.boolean().default(true),
  send_email: z.boolean().default(false),
  send_sms: z.boolean().default(false),
});

export const settingsSchema = z.object({
  site_name: z.string().optional(),
  site_description: z.string().optional(),
  contact_email: z.string().email().optional(),
  contact_phone: z.string().optional(),
  booking_lead_time: z.coerce.number().min(0).optional(),
  max_booking_days: z.coerce.number().min(1).optional(),
  commission_percentage: z.coerce.number().min(0).max(100).optional(),
  currency: z.string().optional(),
  timezone: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OtpInput = z.infer<typeof otpSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type EmployeeInput = z.infer<typeof employeeSchema>;
export type Address = z.infer<typeof addressSchema>;