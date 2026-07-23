import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const createReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId, rating, title, review } = req.body;

    const existing = await prisma.review.findUnique({ where: { bookingId } });
    if (existing) { sendError(res, 'Review already exists for this booking', 409); return; }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      select: { serviceId: true, staffId: true },
    });
    if (!booking) { sendError(res, 'Booking not found', 404); return; }

    const newReview = await prisma.review.create({
      data: {
        bookingId,
        serviceId: booking.serviceId,
        customerId: req.user!.id,
        staffId: booking.staffId,
        rating,
        title: title || '',
        review: review || '',
      },
    });

    sendSuccess(res, newReview, 'Review created', 201);
  } catch (error: any) { logger.error(`Create review error: ${error.message}`); sendError(res, error.message); }
};

export const getReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const serviceId = req.query.serviceId as string;
    const rating = parseInt(req.query.rating as string);

    const where: any = { status: 'approved' };
    if (serviceId) where.serviceId = serviceId;
    if (rating) where.rating = rating;

    const total = await prisma.review.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const reviews = await prisma.review.findMany({
      where,
      include: {
        customer: { select: { name: true, avatar: true } },
        service: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, reviews, 'Reviews fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get reviews error: ${error.message}`); sendError(res, error.message); }
};

export const getReviewById = async (req: Request, res: Response): Promise<void> => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: req.params.id },
      include: {
        customer: { select: { name: true, avatar: true } },
        service: { select: { name: true, images: true } },
      },
    });
    if (!review) { sendError(res, 'Review not found', 404); return; }
    sendSuccess(res, review, 'Review fetched');
  } catch (error: any) { logger.error(`Get review error: ${error.message}`); sendError(res, error.message); }
};

export const updateReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { rating, title, review } = req.body;
    const data: any = {};
    if (rating) data.rating = rating;
    if (title !== undefined) data.title = title;
    if (review !== undefined) data.review = review;

    const existing = await prisma.review.findUnique({ where: { id: req.params.id } });
    if (!existing || existing.customerId !== req.user!.id) {
      sendError(res, 'Review not found or access denied', 404);
      return;
    }

    const updated = await prisma.review.update({
      where: { id: req.params.id },
      data,
    });

    sendSuccess(res, updated, 'Review updated');
  } catch (error: any) { logger.error(`Update review error: ${error.message}`); sendError(res, error.message); }
};

export const deleteReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const review = await prisma.review.findUnique({ where: { id: req.params.id } });
    if (!review) { sendError(res, 'Review not found or access denied', 404); return; }
    if (req.user!.role === 'customer' && review.customerId !== req.user!.id) {
      sendError(res, 'Review not found or access denied', 404);
      return;
    }

    await prisma.review.delete({ where: { id: req.params.id } });
    sendSuccess(res, null, 'Review deleted');
  } catch (error: any) { logger.error(`Delete review error: ${error.message}`); sendError(res, error.message); }
};

export const approveReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const review = await prisma.review.update({
      where: { id: req.params.id },
      data: { status: 'approved' },
    });
    if (!review) { sendError(res, 'Review not found', 404); return; }
    sendSuccess(res, review, 'Review approved');
  } catch (error: any) { logger.error(`Approve review error: ${error.message}`); sendError(res, error.message); }
};

export const getServiceReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const { serviceId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const where = { serviceId, status: 'approved' as const };
    const total = await prisma.review.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const reviews = await prisma.review.findMany({
      where,
      include: {
        customer: { select: { name: true, avatar: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    const [avgResult, r1, r2, r3, r4, r5] = await Promise.all([
      prisma.review.aggregate({ where, _avg: { rating: true } }),
      prisma.review.count({ where: { ...where, rating: 1 } }),
      prisma.review.count({ where: { ...where, rating: 2 } }),
      prisma.review.count({ where: { ...where, rating: 3 } }),
      prisma.review.count({ where: { ...where, rating: 4 } }),
      prisma.review.count({ where: { ...where, rating: 5 } }),
    ]);

    const stats = {
      averageRating: avgResult._avg.rating || 0,
      totalReviews: total,
      rating1: r1,
      rating2: r2,
      rating3: r3,
      rating4: r4,
      rating5: r5,
    };

    sendSuccess(res, { reviews, stats }, 'Service reviews fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get service reviews error: ${error.message}`); sendError(res, error.message); }
};