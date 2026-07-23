import { z } from 'zod';

export const createBookingSchema = z.object({
  body: z.object({
    serviceId: z.string().min(1, 'Service ID is required'),
    date: z.string().min(1, 'Date is required'),
    timeSlot: z.object({
      start: z.string().min(1, 'Start time is required'),
      end: z.string().min(1, 'End time is required'),
    }),
    address: z.object({
      street: z.string().min(1, 'Street address is required'),
      city: z.string().min(1, 'City is required'),
      zone: z.string().min(1, 'Zone is required'),
      landmark: z.string().optional().default(''),
      coordinates: z.object({
        lat: z.number().optional().default(0),
        lng: z.number().optional().default(0),
      }).optional().default({ lat: 0, lng: 0 }),
    }),
    addOnIds: z.array(z.string()).optional().default([]),
    couponCode: z.string().optional().default(''),
    paymentMethod: z.enum(['stripe', 'sslcommerz', 'bkash', 'nagad', 'wallet', 'cod']).default('cod'),
    notes: z.string().max(1000).optional().default(''),
  }),
});

export const updateBookingSchema = z.object({
  body: z.object({
    status: z.enum(['pending', 'assigned', 'in_progress', 'completed', 'cancelled', 'rescheduled']).optional(),
    staffId: z.string().optional(),
    cancellationReason: z.string().max(500).optional(),
    notes: z.string().max(1000).optional(),
  }),
});

export const assignBookingSchema = z.object({
  body: z.object({
    staffId: z.string().min(1, 'Staff ID is required'),
  }),
});

export const rescheduleBookingSchema = z.object({
  body: z.object({
    date: z.string().min(1, 'New date is required'),
    timeSlot: z.object({
      start: z.string().min(1, 'Start time is required'),
      end: z.string().min(1, 'End time is required'),
    }),
  }),
});

export const rateBookingSchema = z.object({
  body: z.object({
    rating: z.number().min(1, 'Rating must be at least 1').max(5, 'Rating must not exceed 5'),
    title: z.string().max(200).optional().default(''),
    review: z.string().max(2000).optional().default(''),
  }),
});