import api from '@/lib/axios';
import type { Booking, PaginatedResponse } from '@/types';

export const bookingsApi = {
  createBooking: (data: Partial<Booking>) =>
    api.post<Booking>('/bookings', data).then((r) => r.data),

  getBookings: (params?: Record<string, string>) =>
    api.get<PaginatedResponse<Booking>>('/bookings', { params }).then((r) => r.data),

  getBookingById: (id: string) =>
    api.get<Booking>(`/bookings/${id}`).then((r) => r.data),

  cancelBooking: (id: string, reason?: string) =>
    api.post<Booking>(`/bookings/${id}/cancel`, { reason }).then((r) => r.data),

  rescheduleBooking: (id: string, data: { scheduled_date: string; scheduled_time: string }) =>
    api.put<Booking>(`/bookings/${id}/reschedule`, data).then((r) => r.data),

  assignStaff: (id: string, employeeId: string) =>
    api.post<Booking>(`/bookings/${id}/assign`, { employee_id: employeeId }).then((r) => r.data),

  completeBooking: (id: string, data?: Record<string, unknown>) =>
    api.post<Booking>(`/bookings/${id}/complete`, data).then((r) => r.data),

  rateBooking: (id: string, data: { rating: number; comment?: string }) =>
    api.post<Booking>(`/bookings/${id}/rate`, data).then((r) => r.data),

  acceptBooking: (id: string) =>
    api.post<Booking>(`/bookings/${id}/accept`).then((r) => r.data),

  rejectBooking: (id: string, reason?: string) =>
    api.post<Booking>(`/bookings/${id}/reject`, { reason }).then((r) => r.data),

  startService: (id: string) =>
    api.post<Booking>(`/bookings/${id}/start`).then((r) => r.data),
};
