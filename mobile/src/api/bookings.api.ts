import client from './client';
import {
  ApiResponse,
  PaginatedResponse,
  Booking,
  CreateBookingRequest,
  Review,
  SubmitReviewRequest,
  BookingStatus,
} from '../types';

export const bookingsApi = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: BookingStatus;
  }): Promise<ApiResponse<PaginatedResponse<Booking>>> => {
    const response = await client.get('/bookings', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Booking>> => {
    const response = await client.get(`/bookings/${id}`);
    return response.data;
  },

  create: async (data: CreateBookingRequest): Promise<ApiResponse<Booking>> => {
    const response = await client.post('/bookings', data);
    return response.data;
  },

  cancel: async (id: string, reason: string): Promise<ApiResponse<Booking>> => {
    const response = await client.post(`/bookings/${id}/cancel`, { reason });
    return response.data;
  },

  reschedule: async (
    id: string,
    data: { scheduledDate: string; scheduledTime: string }
  ): Promise<ApiResponse<Booking>> => {
    const response = await client.post(`/bookings/${id}/reschedule`, data);
    return response.data;
  },

  getTracking: async (id: string): Promise<ApiResponse<Booking>> => {
    const response = await client.get(`/bookings/${id}/tracking`);
    return response.data;
  },

  submitReview: async (data: SubmitReviewRequest): Promise<ApiResponse<Review>> => {
    const response = await client.post('/reviews', data);
    return response.data;
  },

  getReviews: async (
    serviceId: string,
    params?: { page?: number; limit?: number }
  ): Promise<ApiResponse<PaginatedResponse<Review>>> => {
    const response = await client.get(`/reviews/service/${serviceId}`, { params });
    return response.data;
  },
};