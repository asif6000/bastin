import api from '@/lib/axios';
import type { Service, Category, SubCategory, PaginatedResponse } from '@/types';

const mapService = (s: any): Service => ({
  id: s.id,
  name: s.name,
  description: s.description || '',
  category_id: s.categoryId || '',
  sub_category_id: s.subCategory || '',
  category: s.category ? { ...s.category, image_url: s.category.image || '', is_active: s.category.isActive ?? true, display_order: s.category.displayOrder ?? 0, service_count: s.category.serviceCount ?? 0, created_at: s.category.createdAt || '' } : undefined,
  price: s.price,
  discounted_price: s.discountedPrice,
  duration: s.duration,
  image_urls: (() => { try { return typeof s.images === 'string' ? JSON.parse(s.images) : (Array.isArray(s.images) ? s.images : s.coverImage ? [s.coverImage] : []) } catch { return s.coverImage ? [s.coverImage] : [] } })(),
  tags: (() => { try { return typeof s.tags === 'string' ? JSON.parse(s.tags) : (Array.isArray(s.tags) ? s.tags : []) } catch { return [] } })(),
  is_active: s.isActive ?? true,
  rating: s.rating ?? 0,
  review_count: s.totalReviews ?? 0,
  booking_count: s.bookingCount ?? 0,
  created_at: s.createdAt || '',
});

const mapCategory = (c: any): Category => ({
  id: c.id,
  name: c.name,
  description: c.description,
  icon: c.icon,
  image_url: c.image || '',
  is_active: c.isActive ?? true,
  display_order: c.displayOrder ?? 0,
  service_count: c.serviceCount ?? 0,
  created_at: c.createdAt || '',
});

export const servicesApi = {
  getServices: (params?: Record<string, string>) =>
    api.get('/services', { params }).then((r) => {
      const data = Array.isArray(r.data) ? r.data : [];
      const pagination = (r as any).pagination;
      return { data: data.map(mapService), total: pagination?.total ?? data.length, page: pagination?.page ?? 1, limit: pagination?.limit ?? 20, total_pages: pagination?.pages ?? 1 } as PaginatedResponse<Service>;
    }),

  getServiceById: (id: string) =>
    api.get(`/services/${id}`).then((r) => mapService(r.data)),

  createService: (data: Partial<Service>) =>
    api.post('/services', data).then((r) => mapService(r.data)),

  updateService: (id: string, data: Partial<Service>) =>
    api.put(`/services/${id}`, data).then((r) => mapService(r.data)),

  deleteService: (id: string) =>
    api.delete(`/services/${id}`).then((r) => r.data),

  getCategories: (params?: Record<string, string>) =>
    api.get('/services/categories', { params }).then((r) => {
      const data = Array.isArray(r.data) ? r.data : [];
      const pagination = (r as any).pagination;
      return { data: data.map(mapCategory), total: pagination?.total ?? data.length, page: pagination?.page ?? 1, limit: pagination?.limit ?? 20, total_pages: pagination?.pages ?? 1 } as PaginatedResponse<Category>;
    }),

  getCategoryById: (id: string) =>
    api.get(`/services/categories/${id}`).then((r) => mapCategory(r.data)),

  createCategory: (data: Partial<Category>) =>
    api.post('/services/categories', data).then((r) => mapCategory(r.data)),

  updateCategory: (id: string, data: Partial<Category>) =>
    api.put(`/services/categories/${id}`, data).then((r) => mapCategory(r.data)),

  deleteCategory: (id: string) =>
    api.delete(`/services/categories/${id}`).then((r) => r.data),

  getSubCategories: (params?: Record<string, string>) =>
    api.get('/services/categories', { params }).then((r) => {
      const cats = Array.isArray(r.data) ? r.data : [];
      const subs: SubCategory[] = [];
      cats.forEach((cat: any) => {
        if (cat.subCategories) {
          cat.subCategories.forEach((sub: any) => {
            subs.push({
              id: sub.id,
              name: sub.name,
              description: sub.description,
              category_id: sub.categoryId || cat.id,
              image_url: sub.image || '',
              is_active: sub.isActive ?? true,
              service_count: sub.serviceCount ?? 0,
            });
          });
        }
      });
      return { data: subs, total: subs.length, page: 1, limit: subs.length, total_pages: 1 } as PaginatedResponse<SubCategory>;
    }),

  createSubCategory: (data: Partial<SubCategory>) =>
    api.post(`/services/categories/${data.category_id}/subcategories`, data).then((r) => r.data),

  updateSubCategory: (id: string, data: Partial<SubCategory>) =>
    api.put(`/sub-categories/${id}`, data).then((r) => r.data),

  deleteSubCategory: (id: string) =>
    api.delete(`/sub-categories/${id}`).then((r) => r.data),
};
