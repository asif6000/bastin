import client from './client';
import {
  ApiResponse,
  PaginatedResponse,
  Wallet,
  WalletTransaction,
  Coupon,
  Invoice,
} from '../types';

export const paymentsApi = {
  getWallet: async (): Promise<ApiResponse<Wallet>> => {
    const response = await client.get('/wallet');
    return response.data;
  },

  getTransactions: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<WalletTransaction>>> => {
    const response = await client.get('/wallet/transactions', { params });
    return response.data;
  },

  addMoney: async (data: {
    amount: number;
    paymentMethod: string;
  }): Promise<ApiResponse<WalletTransaction>> => {
    const response = await client.post('/wallet/add', data);
    return response.data;
  },

  getCoupons: async (): Promise<ApiResponse<Coupon[]>> => {
    const response = await client.get('/coupons');
    return response.data;
  },

  validateCoupon: async (params: {
    code: string;
    amount: number;
    serviceId: string;
  }): Promise<ApiResponse<Coupon>> => {
    const response = await client.post('/coupons/validate', params);
    return response.data;
  },

  getInvoices: async (): Promise<ApiResponse<Invoice[]>> => {
    const response = await client.get('/invoices');
    return response.data;
  },

  getInvoiceById: async (id: string): Promise<ApiResponse<Invoice>> => {
    const response = await client.get(`/invoices/${id}`);
    return response.data;
  },

  createPayment: async (data: {
    bookingId: string;
    amount: number;
    paymentMethod: string;
  }): Promise<ApiResponse<{ paymentId: string; status: string }>> => {
    const response = await client.post('/payments', data);
    return response.data;
  },
};