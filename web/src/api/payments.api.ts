import api from '@/lib/axios';
import type { Payment } from '@/types';

export interface RazorpayOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export const paymentsApi = {
  createPaymentIntent: (data: { booking_id: string; amount: number; currency?: string }) =>
    api.post<{ client_secret: string }>('/payments/create-intent', data).then((r) => r.data),

  createRazorpayOrder: (data: { bookingId: string }) =>
    api.post<RazorpayOrderResponse>('/payments/razorpay', data).then((r) => r.data),

  verifyRazorpayPayment: (data: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) =>
    api.post<{ status: string; paymentId: string }>('/payments/razorpay/verify', data).then((r) => r.data),

  processPayment: (data: { booking_id: string; payment_method: string; payment_details?: Record<string, unknown> }) =>
    api.post<Payment>('/payments/process', data).then((r) => r.data),

  getPaymentMethods: () =>
    api.get<string[]>('/payments/methods').then((r) => r.data),

  getPayments: (params?: Record<string, string>) =>
    api.get<{ data: Payment[]; total: number }>('/payments', { params }).then((r) => r.data),
};
