import { z } from 'zod';

export const createCouponSchema = z.object({
  body: z.object({
    code: z.string().min(3, 'Code must be at least 3 characters').max(20, 'Code must not exceed 20 characters').toUpperCase(),
    description: z.string().max(500).optional().default(''),
    discountType: z.enum(['percentage', 'fixed']),
    discountValue: z.number().min(0, 'Discount value must be non-negative'),
    minOrderAmount: z.number().min(0).optional().default(0),
    maxDiscountAmount: z.number().min(0).optional().default(0),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    usageLimit: z.number().min(0).optional().default(0),
    perUserLimit: z.number().min(1).optional().default(1),
    isActive: z.boolean().optional().default(true),
    applicableServices: z.array(z.string()).optional().default([]),
    applicableCategories: z.array(z.string()).optional().default([]),
    applicableUsers: z.array(z.string()).optional().default([]),
  }),
});

export const updateCouponSchema = z.object({
  body: z.object({
    description: z.string().max(500).optional(),
    discountType: z.enum(['percentage', 'fixed']).optional(),
    discountValue: z.number().min(0).optional(),
    minOrderAmount: z.number().min(0).optional(),
    maxDiscountAmount: z.number().min(0).optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    usageLimit: z.number().min(0).optional(),
    perUserLimit: z.number().min(1).optional(),
    isActive: z.boolean().optional(),
    applicableServices: z.array(z.string()).optional(),
    applicableCategories: z.array(z.string()).optional(),
    applicableUsers: z.array(z.string()).optional(),
  }),
});

export const validateCouponSchema = z.object({
  body: z.object({
    code: z.string().min(1, 'Coupon code is required').toUpperCase(),
    serviceId: z.string().min(1, 'Service ID is required'),
    totalAmount: z.number().min(0, 'Total amount must be non-negative'),
  }),
});

export const applyCouponSchema = z.object({
  body: z.object({
    code: z.string().min(1, 'Coupon code is required').toUpperCase(),
  }),
});