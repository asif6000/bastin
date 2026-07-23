import client from './client';
import {
  ApiResponse,
  PaginatedResponse,
  NotificationItem,
  Offer,
  Address,
  Coupon,
} from '../types';

export const miscApi = {
  getNotifications: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<NotificationItem>>> => {
    const response = await client.get('/notifications', { params });
    return response.data;
  },

  markNotificationRead: async (id: string): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.post(`/notifications/${id}/read`);
    return response.data;
  },

  markAllNotificationsRead: async (): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.post('/notifications/read-all');
    return response.data;
  },

  getUnreadCount: async (): Promise<ApiResponse<{ count: number }>> => {
    const response = await client.get('/notifications/unread-count');
    return response.data;
  },

  getOffers: async (): Promise<ApiResponse<Offer[]>> => {
    const response = await client.get('/offers');
    return response.data;
  },

  getAddresses: async (): Promise<ApiResponse<Address[]>> => {
    const response = await client.get('/addresses');
    return response.data;
  },

  createAddress: async (data: Omit<Address, 'id' | 'userId'>): Promise<ApiResponse<Address>> => {
    const response = await client.post('/addresses', data);
    return response.data;
  },

  updateAddress: async (id: string, data: Partial<Address>): Promise<ApiResponse<Address>> => {
    const response = await client.patch(`/addresses/${id}`, data);
    return response.data;
  },

  deleteAddress: async (id: string): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.delete(`/addresses/${id}`);
    return response.data;
  },

  submitSupport: async (data: {
    subject: string;
    message: string;
    category: string;
    bookingId?: string;
  }): Promise<ApiResponse<{ ticketId: string }>> => {
    const response = await client.post('/support', data);
    return response.data;
  },
};