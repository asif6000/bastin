import api from '@/lib/axios';
import type { AuthResponse, LoginCredentials, RegisterData, User } from '@/types';

const mapUser = (u: any): User => ({
  id: u.id,
  name: u.name,
  email: u.email,
  phone: u.phone,
  avatar_url: u.avatar || '',
  role: u.role,
  is_active: u.isActive ?? true,
  city_id: u.city || '',
  zone_ids: Array.isArray(u.zone) ? u.zone : (u.zone ? [u.zone] : []),
  created_at: u.createdAt || '',
  updated_at: u.updatedAt || '',
});

export const authApi = {
  login: (data: LoginCredentials) =>
    api.post('/auth/login', data).then((r) => {
      const d = r.data;
      return {
        user: mapUser(d.user),
        access_token: d.accessToken,
        refresh_token: d.refreshToken,
      } as AuthResponse;
    }),

  register: (data: RegisterData) =>
    api.post('/auth/register', data).then((r) => {
      const d = r.data;
      return {
        user: mapUser(d.user),
        access_token: d.accessToken,
        refresh_token: d.refreshToken,
      } as AuthResponse;
    }),

  verifyOtp: (data: { identifier: string; otp: string }) =>
    api.post<{ verified: boolean }>('/auth/verify-otp', data).then((r) => r.data),

  forgotPassword: (data: { email: string }) =>
    api.post<{ message: string }>('/auth/forgot-password', data).then((r) => r.data),

  resetPassword: (data: { token: string; password: string; confirmPassword: string }) =>
    api.post<{ message: string }>('/auth/reset-password', data).then((r) => r.data),

  getProfile: () =>
    api.get('/auth/profile').then((r) => mapUser(r.data)),

  updateProfile: (data: Partial<User>) =>
    api.put('/auth/profile', data).then((r) => mapUser(r.data)),
};
