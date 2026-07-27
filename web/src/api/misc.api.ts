import api from '@/lib/axios';
import type { Coupon, Offer, WalletTransaction, Notification, Invoice, Review, Contact, Subscription, City, Zone, Blog, Faq, Testimonial, ActivityLog, PaginatedResponse } from '@/types';

const mapOffer = (o: any): Offer => ({
  id: o.id,
  name: o.title || o.name || '',
  description: o.description,
  discount_type: o.discountType,
  discount_value: o.discountValue,
  service_ids: Array.isArray(o.services) ? o.services.map((s: any) => s.id || s) : [],
  services: Array.isArray(o.services) ? o.services : [],
  valid_from: o.startDate || '',
  valid_until: o.endDate || '',
  image_url: o.image || '',
  is_active: o.isActive ?? true,
});

const mapReview = (r: any): Review => ({
  id: r.id,
  booking_id: r.bookingId || '',
  customer_id: r.customerId || '',
  rating: r.rating,
  comment: r.review || r.comment || '',
  customer: r.customer ? { id: r.customer.id, name: r.customer.name, email: r.customer.email || '', phone: r.customer.phone || '', role: r.customer.role || 'customer', is_active: r.customer.isActive ?? true, created_at: r.customer.createdAt || '', updated_at: r.customer.updatedAt || '' } : undefined,
  created_at: r.createdAt || '',
});

const mapCoupon = (c: any): Coupon => ({
  id: c.id,
  code: c.code,
  type: c.discountType,
  value: c.discountValue,
  min_order_amount: c.minOrderAmount,
  max_discount: c.maxDiscountAmount,
  valid_from: c.startDate || '',
  valid_until: c.endDate || '',
  usage_limit: c.usageLimit,
  usage_count: c.usedCount,
  is_active: c.isActive ?? true,
});

const mapNotification = (n: any): Notification => ({
  id: n.id,
  user_id: n.userId || '',
  title: n.title || '',
  body: n.body || n.message || '',
  type: n.type || '',
  is_read: n.isRead ?? false,
  action_url: n.actionUrl || '',
  created_at: n.createdAt || '',
});

const mapInvoice = (i: any): Invoice => ({
  id: i.id,
  invoice_number: i.invoiceNumber || i.id?.slice(0, 8) || '',
  booking_id: i.bookingId || '',
  customer_id: i.customerId || '',
  subtotal: i.subtotal || i.amount || 0,
  tax: i.tax || 0,
  discount: i.discount || 0,
  total: i.total || 0,
  status: i.status || 'unpaid',
  paid_at: i.paidAt || '',
  created_at: i.createdAt || '',
});

const mapPagination = (r: any) => {
  const p = r.pagination || {};
  return { page: p.page ?? 1, limit: p.limit ?? 20, total_pages: p.pages ?? p.totalPages ?? 1, total: p.total ?? 0 };
};

export const miscApi = {
  getCoupons: (params?: Record<string, string>) =>
    api.get('/coupons', { params }).then((r) => ({
      data: (Array.isArray(r.data) ? r.data : []).map(mapCoupon),
      ...mapPagination(r),
    } as PaginatedResponse<Coupon>)),

  createCoupon: (data: Partial<Coupon>) =>
    api.post('/coupons', data).then((r) => r.data),

  updateCoupon: (id: string, data: Partial<Coupon>) =>
    api.put(`/coupons/${id}`, data).then((r) => r.data),

  deleteCoupon: (id: string) =>
    api.delete(`/coupons/${id}`).then((r) => r.data),

  validateCoupon: (code: string, amount?: number) =>
    api.post<Coupon & { valid: boolean; discount_amount: number }>('/coupons/validate', { code, amount }).then((r) => r.data),

  getOffers: (params?: Record<string, string>) =>
    api.get('/offers', { params }).then((r) => ({
      data: (Array.isArray(r.data) ? r.data : []).map(mapOffer),
      ...mapPagination(r),
    } as PaginatedResponse<Offer>)),

  createOffer: (data: Partial<Offer>) =>
    api.post('/offers', data).then((r) => r.data),

  updateOffer: (id: string, data: Partial<Offer>) =>
    api.put(`/offers/${id}`, data).then((r) => r.data),

  deleteOffer: (id: string) =>
    api.delete(`/offers/${id}`).then((r) => r.data),

  getWallet: (userId: string) =>
    api.get(`/wallet/${userId}`).then((r) => r.data),

  getTransactions: (params?: Record<string, string>) =>
    api.get('/wallet/transactions', { params }).then((r) => ({
      data: Array.isArray(r.data) ? r.data : [],
      ...mapPagination(r),
    } as PaginatedResponse<WalletTransaction>)),

  addMoney: (data: { amount: number; payment_method: string }) =>
    api.post('/wallet/add', data).then((r) => r.data),

  withdraw: (data: { amount: number; method: string; details: Record<string, string> }) =>
    api.post('/wallet/withdraw', data).then((r) => r.data),

  getNotifications: (params?: Record<string, string>) =>
    api.get('/notifications/history', { params }).then((r) => ({
      data: (Array.isArray(r.data) ? r.data : []).map(mapNotification),
      ...mapPagination(r),
    } as PaginatedResponse<Notification>)),

  markNotificationRead: (id: string) =>
    api.put(`/notifications/${id}/read`).then((r) => r.data),

  markAllNotificationsRead: () =>
    api.put('/notifications/mark-all-read').then((r) => r.data),

  sendNotification: (data: Partial<Notification> & { target_type: string; target_ids?: string[] }) =>
    api.post('/notifications/send', data).then((r) => r.data),

  getInvoices: (params?: Record<string, string>) =>
    api.get('/invoices', { params }).then((r) => ({
      data: (Array.isArray(r.data) ? r.data : []).map(mapInvoice),
      ...mapPagination(r),
    } as PaginatedResponse<Invoice>)),

  getInvoiceById: (id: string) =>
    api.get(`/invoices/${id}`).then((r) => mapInvoice(r.data)),

  getReviews: (params?: Record<string, string>) =>
    api.get('/reviews', { params }).then((r) => ({
      data: (Array.isArray(r.data) ? r.data : []).map(mapReview),
      ...mapPagination(r),
    } as PaginatedResponse<Review>)),

  createReview: (data: Partial<Review>) =>
    api.post('/reviews', data).then((r) => r.data),

  deleteReview: (id: string) =>
    api.delete(`/reviews/${id}`).then((r) => r.data),

  getSupportMessages: (params?: Record<string, string>) =>
    api.get('/cms/contact-messages', { params }).then((r) => r.data),

  createSupportMessage: (data: Partial<Contact>) =>
    api.post('/cms/contact', data).then((r) => r.data),

  updateSupportMessage: (id: string, data: Partial<Contact>) =>
    api.put(`/support/${id}`, data).then((r) => r.data),

  getSubscriptions: (params?: Record<string, string>) =>
    api.get('/subscriptions/plans', { params }).then((r) => r.data),

  createSubscription: (data: Partial<Subscription>) =>
    api.post('/subscriptions/plans', data).then((r) => r.data),

  updateSubscription: (id: string, data: Partial<Subscription>) =>
    api.put(`/subscriptions/plans/${id}`, data).then((r) => r.data),

  deleteSubscription: (id: string) =>
    api.delete(`/subscriptions/plans/${id}`).then((r) => r.data),

  getCities: (params?: Record<string, string>) =>
    api.get('/areas', { params }).then((r) => r.data),

  createCity: (data: Partial<City>) =>
    api.post('/areas', data).then((r) => r.data),

  updateCity: (id: string, data: Partial<City>) =>
    api.put(`/areas/${id}`, data).then((r) => r.data),

  deleteCity: (id: string) =>
    api.delete(`/areas/${id}`).then((r) => r.data),

  getZones: (params?: Record<string, string>) =>
    api.get('/areas', { params }).then((r) => r.data),

  createZone: (data: Partial<Zone>) =>
    api.post('/areas', data).then((r) => r.data),

  updateZone: (id: string, data: Partial<Zone>) =>
    api.put(`/areas/${id}`, data).then((r) => r.data),

  deleteZone: (id: string) =>
    api.delete(`/areas/${id}`).then((r) => r.data),

  getHeroSlides: (params?: Record<string, string>) =>
    api.get('/cms/hero-slides', { params }).then((r) => r.data),

  createHeroSlide: (data: { title: string; subtitle?: string; description?: string; image: string; link?: string; displayOrder?: number; isActive?: boolean }) =>
    api.post('/cms/hero-slides', data).then((r) => r.data),

  updateHeroSlide: (id: string, data: Record<string, unknown>) =>
    api.put(`/cms/hero-slides/${id}`, data).then((r) => r.data),

  deleteHeroSlide: (id: string) =>
    api.delete(`/cms/hero-slides/${id}`).then((r) => r.data),

  getBlogs: (params?: Record<string, string>) =>
    api.get('/cms/blogs', { params }).then((r) => r.data),

  createBlog: (data: Partial<Blog>) =>
    api.post('/cms/blogs', data).then((r) => r.data),

  updateBlog: (id: string, data: Partial<Blog>) =>
    api.put(`/cms/blogs/${id}`, data).then((r) => r.data),

  deleteBlog: (id: string) =>
    api.delete(`/cms/blogs/${id}`).then((r) => r.data),

  getFaqs: (params?: Record<string, string>) =>
    api.get('/cms/faqs', { params }).then((r) => r.data),

  createFaq: (data: Partial<Faq>) =>
    api.post('/cms/faqs', data).then((r) => r.data),

  updateFaq: (id: string, data: Partial<Faq>) =>
    api.put(`/cms/faqs/${id}`, data).then((r) => r.data),

  deleteFaq: (id: string) =>
    api.delete(`/cms/faqs/${id}`).then((r) => r.data),

  getTestimonials: (params?: Record<string, string>) =>
    api.get('/cms/testimonials', { params }).then((r) => r.data),

  createTestimonial: (data: Partial<Testimonial>) =>
    api.post('/cms/testimonials', data).then((r) => r.data),

  updateTestimonial: (id: string, data: Partial<Testimonial>) =>
    api.put(`/cms/testimonials/${id}`, data).then((r) => r.data),

  deleteTestimonial: (id: string) =>
    api.delete(`/cms/testimonials/${id}`).then((r) => r.data),

  getActivityLogs: (params?: Record<string, string>) =>
    api.get('/activity-logs', { params }).then((r) => r.data),

  getSettings: () =>
    api.get('/settings').then((r) => r.data),

  updateSettings: (data: Record<string, unknown>) =>
    api.put('/settings', data).then((r) => r.data),

  getRoles: (params?: Record<string, string>) =>
    api.get<PaginatedResponse<{ id: string; name: string; permissions: string[] }>>('/roles', { params }).then((r) => r.data),

  createRole: (data: { name: string; permissions: string[] }) =>
    api.post('/roles', data).then((r) => r.data),

  updateRole: (id: string, data: { name?: string; permissions?: string[] }) =>
    api.put(`/roles/${id}`, data).then((r) => r.data),

  deleteRole: (id: string) =>
    api.delete(`/roles/${id}`).then((r) => r.data),
};
