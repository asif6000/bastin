import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  createFaq,
  getFaqs,
  updateFaq,
  deleteFaq,
  createTestimonial,
  getTestimonials,
  updateTestimonial,
  deleteTestimonial,
  createHeroSlide,
  getHeroSlides,
  updateHeroSlide,
  deleteHeroSlide,
  getContactMessages,
  replyContactMessage,
  createContactMessage,
  deleteContactMessage,
} from '../controllers/cms.controller';

const router = Router();

const blogSchema = z.object({
  title: z.string().min(2).max(300),
  content: z.string().min(1),
  excerpt: z.string().max(500).optional().default(''),
  coverImage: z.string().optional().default(''),
  author: z.string().optional().default('Admin'),
  tags: z.array(z.string()).optional().default([]),
  category: z.string().optional().default('General'),
  status: z.enum(['draft', 'published', 'archived']).optional().default('draft'),
});

const faqSchema = z.object({
  question: z.string().min(1).max(500),
  answer: z.string().min(1).max(3000),
  category: z.string().optional().default('General'),
  displayOrder: z.number().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

const testimonialSchema = z.object({
  name: z.string().min(1).max(100),
  designation: z.string().optional().default(''),
  avatar: z.string().optional().default(''),
  content: z.string().min(1).max(1000),
  rating: z.number().min(1).max(5).optional().default(5),
  displayOrder: z.number().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().optional().default(''),
  subject: z.string().min(1).max(200),
  message: z.string().min(1).max(3000),
});

router.post('/blogs', authenticate, authorize('super_admin', 'admin'), validateBody(blogSchema), createBlog);
router.get('/blogs', getBlogs);
router.get('/blogs/:id', getBlogById);
router.put('/blogs/:id', authenticate, authorize('super_admin', 'admin'), validateBody(blogSchema.partial()), updateBlog);
router.delete('/blogs/:id', authenticate, authorize('super_admin', 'admin'), deleteBlog);

router.post('/faqs', authenticate, authorize('super_admin', 'admin'), validateBody(faqSchema), createFaq);
router.get('/faqs', getFaqs);
router.put('/faqs/:id', authenticate, authorize('super_admin', 'admin'), validateBody(faqSchema.partial()), updateFaq);
router.delete('/faqs/:id', authenticate, authorize('super_admin', 'admin'), deleteFaq);

router.post('/testimonials', authenticate, authorize('super_admin', 'admin'), validateBody(testimonialSchema), createTestimonial);
router.get('/testimonials', getTestimonials);
router.put('/testimonials/:id', authenticate, authorize('super_admin', 'admin'), validateBody(testimonialSchema.partial()), updateTestimonial);
router.delete('/testimonials/:id', authenticate, authorize('super_admin', 'admin'), deleteTestimonial);

router.get('/hero-slides', getHeroSlides);
router.post('/hero-slides', authenticate, authorize('super_admin', 'admin'), validateBody(z.object({
  title: z.string().min(1).max(200),
  subtitle: z.string().optional().default(''),
  description: z.string().optional().default(''),
  image: z.string().min(1),
  link: z.string().optional().default(''),
  displayOrder: z.number().optional().default(0),
  isActive: z.boolean().optional().default(true),
})), createHeroSlide);
router.put('/hero-slides/:id', authenticate, authorize('super_admin', 'admin'), updateHeroSlide);
router.delete('/hero-slides/:id', authenticate, authorize('super_admin', 'admin'), deleteHeroSlide);

router.post('/contact', createContactMessage);
router.get('/contact-messages', authenticate, authorize('super_admin', 'admin'), getContactMessages);
router.delete('/contact-messages/:id', authenticate, authorize('super_admin', 'admin'), deleteContactMessage);

export default router;
