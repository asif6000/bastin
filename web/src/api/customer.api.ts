import api from '@/lib/axios';
import type { User, PaginatedResponse } from '@/types';

export const customerApi = {
  getCustomers: (params?: Record<string, string>) =>
    api.get<PaginatedResponse<User>>('/admin/customers', { params }).then((r) => r.data),

  getCustomerById: (id: string) =>
    api.get<User & { total_bookings: number; total_spent: number; avg_rating: number }>(`/admin/customers/${id}`).then((r) => r.data),
};
