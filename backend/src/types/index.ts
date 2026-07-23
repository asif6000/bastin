import { Request } from 'express';

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'super_admin' | 'admin' | 'seller' | 'customer';
  avatar: string;
  address: string;
  city: string;
  zone: string;
  isActive: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  fcmToken: string;
  googleId?: string;
  appleId?: string;
  refreshToken?: string;
  wallet: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
    email: string;
  };
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export type UserRole = 'super_admin' | 'admin' | 'seller' | 'customer';

export type BookingStatus =
  | 'pending'
  | 'assigned'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'rescheduled';

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded' | 'partially_refunded';

export type PaymentMethod = 'stripe' | 'sslcommerz' | 'bkash' | 'nagad' | 'wallet' | 'cod';

export type EmployeeRole = 'staff' | 'technician' | 'driver' | 'supervisor';

export type NotificationType = 'push' | 'email' | 'sms';

export type DiscountType = 'percentage' | 'fixed';

export type OfferType = 'discount' | 'bundle' | 'seasonal' | 'flash';

export type WalletTransactionType = 'credit' | 'debit';