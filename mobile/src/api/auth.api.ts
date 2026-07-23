import client from './client';
import {
  ApiResponse,
  TokenResponse,
  LoginRequest,
  RegisterRequest,
  OTPRequest,
  OTPVerifyRequest,
  ForgetPasswordRequest,
  ResetPasswordRequest,
  User,
} from '../types';

export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<TokenResponse>> => {
    const response = await client.post('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<ApiResponse<TokenResponse>> => {
    const response = await client.post('/auth/register', data);
    return response.data;
  },

  sendOTP: async (data: OTPRequest): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.post('/auth/otp/send', data);
    return response.data;
  },

  verifyOTP: async (data: OTPVerifyRequest): Promise<ApiResponse<TokenResponse>> => {
    const response = await client.post('/auth/otp/verify', data);
    return response.data;
  },

  forgotPassword: async (data: ForgetPasswordRequest): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.post('/auth/forgot-password', data);
    return response.data;
  },

  resetPassword: async (data: ResetPasswordRequest): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.post('/auth/reset-password', data);
    return response.data;
  },

  googleLogin: async (idToken: string): Promise<ApiResponse<TokenResponse>> => {
    const response = await client.post('/auth/google', { idToken });
    return response.data;
  },

  appleLogin: async (identityToken: string): Promise<ApiResponse<TokenResponse>> => {
    const response = await client.post('/auth/apple', { identityToken });
    return response.data;
  },

  refreshToken: async (refreshToken: string): Promise<ApiResponse<TokenResponse>> => {
    const response = await client.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  logout: async (): Promise<void> => {
    await client.post('/auth/logout');
  },

  getProfile: async (): Promise<ApiResponse<User>> => {
    const response = await client.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (data: Partial<User>): Promise<ApiResponse<User>> => {
    const response = await client.patch('/auth/profile', data);
    return response.data;
  },

  changePassword: async (data: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.post('/auth/change-password', data);
    return response.data;
  },

  deleteAccount: async (): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await client.delete('/auth/account');
    return response.data;
  },
};