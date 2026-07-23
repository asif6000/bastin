import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name must not exceed 100 characters'),
    email: z.string().email('Invalid email address').toLowerCase().trim(),
    phone: z.string().min(10, 'Phone must be at least 10 digits').max(15, 'Phone must not exceed 15 digits').regex(/^\+?[0-9]+$/, 'Invalid phone number'),
    password: z.string().min(6, 'Password must be at least 6 characters').max(50, 'Password must not exceed 50 characters'),
    role: z.enum(['customer', 'seller']).default('customer').optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address').toLowerCase().trim(),
    password: z.string().min(1, 'Password is required'),
  }),
});

export const googleLoginSchema = z.object({
  body: z.object({
    idToken: z.string().min(1, 'Google ID token is required'),
  }),
});

export const appleLoginSchema = z.object({
  body: z.object({
    identityToken: z.string().min(1, 'Apple identity token is required'),
    fullName: z.string().optional(),
  }),
});

export const otpLoginSchema = z.object({
  body: z.object({
    phone: z.string().min(10, 'Phone must be at least 10 digits').max(15).regex(/^\+?[0-9]+$/, 'Invalid phone number'),
  }),
});

export const verifyOtpSchema = z.object({
  body: z.object({
    phone: z.string().min(10, 'Phone must be at least 10 digits').max(15).regex(/^\+?[0-9]+$/, 'Invalid phone number'),
    otp: z.string().min(4, 'OTP must be at least 4 characters').max(8, 'OTP must not exceed 8 characters'),
  }),
});

export const emailOtpSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address').toLowerCase().trim(),
  }),
});

export const verifyEmailOtpSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address').toLowerCase().trim(),
    otp: z.string().min(4, 'OTP must be at least 4 characters').max(8),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address').toLowerCase().trim(),
  }),
});

export const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string().min(1, 'Reset token is required'),
    newPassword: z.string().min(6, 'Password must be at least 6 characters').max(50),
  }),
});

export const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(1, 'Refresh token is required'),
  }),
});

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100).optional(),
    phone: z.string().min(10).max(15).regex(/^\+?[0-9]+$/).optional(),
    address: z.string().max(500).optional(),
    city: z.string().max(100).optional(),
    zone: z.string().max(100).optional(),
  }),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters').max(50),
});

export const fcmTokenSchema = z.object({
  fcmToken: z.string().min(1, 'FCM token is required'),
});