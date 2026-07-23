import { Response, Request } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const addToWishlist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { serviceId } = req.body;

    const service = await prisma.service.findUnique({ where: { id: serviceId } });
    if (!service) { sendError(res, 'Service not found', 404); return; }

    const existing = await prisma.wishlist.findFirst({
      where: { userId: req.user!.id, serviceId },
    });
    if (existing) { sendError(res, 'Service already in wishlist', 409); return; }

    const wishlist = await prisma.wishlist.create({
      data: { userId: req.user!.id, serviceId },
    });
    sendSuccess(res, wishlist, 'Added to wishlist', 201);
  } catch (error: any) { logger.error(`Add to wishlist error: ${error.message}`); sendError(res, error.message); }
};

export const removeFromWishlist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const item = await prisma.wishlist.findFirst({
      where: { userId: req.user!.id, serviceId: req.params.serviceId },
    });
    if (!item) { sendError(res, 'Item not found in wishlist', 404); return; }

    await prisma.wishlist.delete({ where: { id: item.id } });
    sendSuccess(res, null, 'Removed from wishlist');
  } catch (error: any) { logger.error(`Remove wishlist error: ${error.message}`); sendError(res, error.message); }
};

export const getWishlist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const where = { userId: req.user!.id };
    const total = await prisma.wishlist.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const items = await prisma.wishlist.findMany({
      where,
      include: {
        service: {
          select: {
            name: true,
            slug: true,
            price: true,
            discountedPrice: true,
            duration: true,
            coverImage: true,
            images: true,
            rating: true,
            totalReviews: true,
            isActive: true,
            category: { select: { name: true, slug: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, items, 'Wishlist fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get wishlist error: ${error.message}`); sendError(res, error.message); }
};

export const checkWishlist = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const serviceId = req.params.serviceId;
    const item = await prisma.wishlist.findFirst({
      where: { userId: req.user!.id, serviceId },
    });
    sendSuccess(res, { isWishlisted: !!item }, 'Wishlist check');
  } catch (error: any) { logger.error(`Check wishlist error: ${error.message}`); sendError(res, error.message); }
};
