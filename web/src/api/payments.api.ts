import api from '@/lib/axios';
import type { Payment } from '@/types';

export const paymentsApi = {
  createPaymentIntent: (data: { booking_id: string; amount: number; currency?: string }) =>
    api.post<{ client_secret: string }>('/payments/create-intent', data).then((r) => r.data),

  processPayment: (data: { booking_id: string; payment_method: string; payment_details?: Record<string, unknown> }) =>
    api.post<Payment>('/payments/process', data).then((r) => r.data),

  getPaymentMethods: () =>
    api.get<string[]>('/payments/methods').then((r) => r.data),

  getPayments: (params?: Record<string, string>) =>
    api.get<{ data: Payment[]; total: number }>('/payments', { params }).then((r) => r.data),
};
