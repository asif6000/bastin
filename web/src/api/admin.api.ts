import api from '@/lib/axios';
import type { DashboardStats, RevenueChart } from '@/types';

export const adminApi = {
  getDashboardStats: () =>
    api.get<DashboardStats>('/admin/dashboard/stats').then((r) => r.data),

  getRevenueAnalytics: (params?: { period?: string; from?: string; to?: string }) =>
    api.get<RevenueChart>('/admin/dashboard/revenue', { params }).then((r) => r.data),

  getBookingAnalytics: (params?: { period?: string; from?: string; to?: string }) =>
    api.get<{ labels: string[]; data: number[] }>('/admin/dashboard/bookings', { params }).then((r) => r.data),

  getCustomerGrowth: (params?: { period?: string }) =>
    api.get<{ labels: string[]; data: number[] }>('/admin/dashboard/customers', { params }).then((r) => r.data),

  getTopServices: () =>
    api.get<{ id: string; name: string; bookings: number; revenue: number }[]>('/admin/dashboard/top-services').then((r) => r.data),

  getStaffPerformance: () =>
    api.get<{ id: string; name: string; completed: number; rating: number }[]>('/admin/dashboard/staff-performance').then((r) => r.data),

  getReports: (type: string, params?: Record<string, string>) =>
    api.get(`/admin/reports/${type}`, { params }).then((r) => r.data),
};
