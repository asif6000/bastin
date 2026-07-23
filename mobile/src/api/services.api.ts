import client from './client';
import { ApiResponse, PaginatedResponse, Service, Category, SearchParams } from '../types';

export const servicesApi = {
  getAll: async (params?: SearchParams): Promise<ApiResponse<PaginatedResponse<Service>>> => {
    const response = await client.get('/services', { params });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Service>> => {
    const response = await client.get(`/services/${id}`);
    return response.data;
  },

  getFeatured: async (): Promise<ApiResponse<Service[]>> => {
    const response = await client.get('/services/featured');
    return response.data;
  },

  getPopular: async (): Promise<ApiResponse<Service[]>> => {
    const response = await client.get('/services/popular');
    return response.data;
  },

  getOffers: async (): Promise<ApiResponse<Service[]>> => {
    const response = await client.get('/services/offers');
    return response.data;
  },

  getByCategory: async (categoryId: string, params?: SearchParams): Promise<ApiResponse<PaginatedResponse<Service>>> => {
    const response = await client.get(`/services/category/${categoryId}`, { params });
    return response.data;
  },

  search: async (query: string): Promise<ApiResponse<Service[]>> => {
    const response = await client.get('/services/search', { params: { query } });
    return response.data;
  },

  getCategories: async (): Promise<ApiResponse<Category[]>> => {
    const response = await client.get('/categories');
    return response.data;
  },

  getCategoryById: async (id: string): Promise<ApiResponse<Category>> => {
    const response = await client.get(`/categories/${id}`);
    return response.data;
  },
};