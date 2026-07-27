import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination, generateSlug } from '../utils/helpers';
import { logger } from '../utils/logger';

// BLOG CONTROLLERS
export const createBlog = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const data = { ...req.body, slug: generateSlug(req.body.title) + '-' + Date.now().toString(36) };
    const blog = await prisma.blog.create({ data });
    sendSuccess(res, blog, 'Blog created', 201);
  } catch (error: any) { logger.error(`Create blog error: ${error.message}`); sendError(res, error.message); }
};

export const getBlogs = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const filter: any = {};
    if (req.query.status) filter.status = req.query.status;
    else filter.status = 'published';

    const total = await prisma.blog.count({ where: filter });
    const pagination = calculatePagination(page, limit, total);

    const blogs = await prisma.blog.findMany({
      where: filter,
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        coverImage: true,
        author: true,
        tags: true,
        category: true,
        status: true,
        viewCount: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    sendSuccess(res, blogs, 'Blogs fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get blogs error: ${error.message}`); sendError(res, error.message); }
};

export const getBlogById = async (req: Request, res: Response): Promise<void> => {
  try {
    const blog = await prisma.blog.findUnique({ where: { id: req.params.id } });
    if (!blog) { sendError(res, 'Blog not found', 404); return; }
    const updatedBlog = await prisma.blog.update({
      where: { id: req.params.id },
      data: { viewCount: blog.viewCount + 1 },
    });
    sendSuccess(res, updatedBlog, 'Blog fetched');
  } catch (error: any) { logger.error(`Get blog error: ${error.message}`); sendError(res, error.message); }
};

export const updateBlog = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const data = { ...req.body };
    if (data.title) data.slug = generateSlug(data.title) + '-' + Date.now().toString(36);
    const blog = await prisma.blog.update({
      where: { id: req.params.id },
      data,
    });
    if (!blog) { sendError(res, 'Blog not found', 404); return; }
    sendSuccess(res, blog, 'Blog updated');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Blog not found', 404); return; }
    logger.error(`Update blog error: ${error.message}`); sendError(res, error.message);
  }
};

export const deleteBlog = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const blog = await prisma.blog.delete({ where: { id: req.params.id } });
    if (!blog) { sendError(res, 'Blog not found', 404); return; }
    sendSuccess(res, null, 'Blog deleted');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Blog not found', 404); return; }
    logger.error(`Delete blog error: ${error.message}`); sendError(res, error.message);
  }
};

// FAQ CONTROLLERS
export const createFaq = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const faq = await prisma.faq.create({ data: req.body });
    sendSuccess(res, faq, 'FAQ created', 201);
  } catch (error: any) { logger.error(`Create FAQ error: ${error.message}`); sendError(res, error.message); }
};

export const getFaqs = async (req: Request, res: Response): Promise<void> => {
  try {
    const category = req.query.category as string;
    const filter: any = { isActive: true };
    if (category) filter.category = category;
    const faqs = await prisma.faq.findMany({
      where: filter,
      orderBy: { displayOrder: 'asc' },
    });
    sendSuccess(res, faqs, 'FAQs fetched');
  } catch (error: any) { logger.error(`Get FAQs error: ${error.message}`); sendError(res, error.message); }
};

export const updateFaq = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const faq = await prisma.faq.update({
      where: { id: req.params.id },
      data: req.body,
    });
    if (!faq) { sendError(res, 'FAQ not found', 404); return; }
    sendSuccess(res, faq, 'FAQ updated');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'FAQ not found', 404); return; }
    logger.error(`Update FAQ error: ${error.message}`); sendError(res, error.message);
  }
};

export const deleteFaq = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const faq = await prisma.faq.delete({ where: { id: req.params.id } });
    if (!faq) { sendError(res, 'FAQ not found', 404); return; }
    sendSuccess(res, null, 'FAQ deleted');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'FAQ not found', 404); return; }
    logger.error(`Delete FAQ error: ${error.message}`); sendError(res, error.message);
  }
};

// TESTIMONIAL CONTROLLERS
export const createTestimonial = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const testimonial = await prisma.testimonial.create({ data: req.body });
    sendSuccess(res, testimonial, 'Testimonial created', 201);
  } catch (error: any) { logger.error(`Create testimonial error: ${error.message}`); sendError(res, error.message); }
};

export const getTestimonials = async (req: Request, res: Response): Promise<void> => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    sendSuccess(res, testimonials, 'Testimonials fetched');
  } catch (error: any) { logger.error(`Get testimonials error: ${error.message}`); sendError(res, error.message); }
};

export const updateTestimonial = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const t = await prisma.testimonial.update({
      where: { id: req.params.id },
      data: req.body,
    });
    if (!t) { sendError(res, 'Testimonial not found', 404); return; }
    sendSuccess(res, t, 'Testimonial updated');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Testimonial not found', 404); return; }
    logger.error(`Update testimonial error: ${error.message}`); sendError(res, error.message);
  }
};

export const deleteTestimonial = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const t = await prisma.testimonial.delete({ where: { id: req.params.id } });
    if (!t) { sendError(res, 'Testimonial not found', 404); return; }
    sendSuccess(res, null, 'Testimonial deleted');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Testimonial not found', 404); return; }
    logger.error(`Delete testimonial error: ${error.message}`); sendError(res, error.message);
  }
};

// HERO SLIDE CONTROLLERS
export const createHeroSlide = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const slide = await prisma.heroSlide.create({ data: req.body });
    sendSuccess(res, slide, 'Hero slide created', 201);
  } catch (error: any) { logger.error(`Create hero slide error: ${error.message}`); sendError(res, error.message); }
};

export const getHeroSlides = async (req: Request, res: Response): Promise<void> => {
  try {
    const activeOnly = req.query.active !== 'false';
    const slides = await prisma.heroSlide.findMany({
      where: activeOnly ? { isActive: true } : {},
      orderBy: { displayOrder: 'asc' },
    });
    sendSuccess(res, slides, 'Hero slides fetched');
  } catch (error: any) { logger.error(`Get hero slides error: ${error.message}`); sendError(res, error.message); }
};

export const updateHeroSlide = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const slide = await prisma.heroSlide.update({
      where: { id: req.params.id },
      data: req.body,
    });
    if (!slide) { sendError(res, 'Hero slide not found', 404); return; }
    sendSuccess(res, slide, 'Hero slide updated');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Hero slide not found', 404); return; }
    logger.error(`Update hero slide error: ${error.message}`); sendError(res, error.message);
  }
};

export const deleteHeroSlide = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const slide = await prisma.heroSlide.delete({ where: { id: req.params.id } });
    if (!slide) { sendError(res, 'Hero slide not found', 404); return; }
    sendSuccess(res, null, 'Hero slide deleted');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Hero slide not found', 404); return; }
    logger.error(`Delete hero slide error: ${error.message}`); sendError(res, error.message);
  }
};

// CONTACT MESSAGE CONTROLLERS
export const createContactMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const message = await prisma.contactMessage.create({ data: req.body });
    sendSuccess(res, message, 'Message sent', 201);
  } catch (error: any) { logger.error(`Contact message error: ${error.message}`); sendError(res, error.message); }
};

export const getContactMessages = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const status = req.query.status as string;

    const filter: any = {};
    if (status) filter.status = status;

    const total = await prisma.contactMessage.count({ where: filter });
    const pagination = calculatePagination(page, limit, total);

    const messages = await prisma.contactMessage.findMany({
      where: filter,
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });
    sendSuccess(res, messages, 'Contact messages fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get contact messages error: ${error.message}`); sendError(res, error.message); }
};

export const replyContactMessage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { replyMessage } = req.body;
    const message = await prisma.contactMessage.update({
      where: { id: req.params.id },
      data: { status: 'replied', replyMessage, repliedAt: new Date(), isRead: true },
    });
    if (!message) { sendError(res, 'Message not found', 404); return; }
    sendSuccess(res, message, 'Reply sent');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Message not found', 404); return; }
    logger.error(`Reply contact error: ${error.message}`); sendError(res, error.message);
  }
};

export const deleteContactMessage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const message = await prisma.contactMessage.delete({ where: { id: req.params.id } });
    if (!message) { sendError(res, 'Message not found', 404); return; }
    sendSuccess(res, null, 'Contact message deleted');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Message not found', 404); return; }
    logger.error(`Delete contact message error: ${error.message}`); sendError(res, error.message);
  }
};