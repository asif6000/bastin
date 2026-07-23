import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const createOffer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { services, categories, ...rest } = req.body;
    const data: any = { ...rest };
    if (services && Array.isArray(services)) {
      data.services = { connect: services.map((id: string) => ({ id })) };
    }
    if (categories && Array.isArray(categories)) {
      data.categories = { connect: categories.map((id: string) => ({ id })) };
    }
    const offer = await prisma.offer.create({ data });
    sendSuccess(res, offer, 'Offer created', 201);
  } catch (error: any) {
    logger.error(`Create offer error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getOffers = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const isActive = req.query.isActive as string;
    const type = req.query.type as string;

    const filter: any = {};
    if (isActive !== undefined) filter.isActive = isActive === 'true';
    if (type) filter.type = type;

    const total = await prisma.offer.count({ where: filter });
    const pagination = calculatePagination(page, limit, total);

    const offers = await prisma.offer.findMany({
      where: filter,
      include: {
        services: { select: { name: true, price: true } },
        categories: { select: { name: true } },
      },
      orderBy: [{ displayOrder: 'asc' }, { startDate: 'desc' }],
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, offers, 'Offers fetched', 200, pagination);
  } catch (error: any) {
    logger.error(`Get offers error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getActiveOffers = async (req: Request, res: Response): Promise<void> => {
  try {
    const now = new Date();
    const offers = await prisma.offer.findMany({
      where: {
        isActive: true,
        startDate: { lte: now },
        endDate: { gte: now },
      },
      include: {
        services: { select: { name: true, price: true, coverImage: true } },
        categories: { select: { name: true } },
      },
      orderBy: { displayOrder: 'asc' },
    });

    sendSuccess(res, offers, 'Active offers fetched');
  } catch (error: any) {
    logger.error(`Active offers error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getOfferById = async (req: Request, res: Response): Promise<void> => {
  try {
    const offer = await prisma.offer.findUnique({
      where: { id: req.params.id },
      include: { services: true, categories: true },
    });
    if (!offer) { sendError(res, 'Offer not found', 404); return; }
    sendSuccess(res, offer, 'Offer fetched');
  } catch (error: any) {
    logger.error(`Get offer error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateOffer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { services, categories, ...rest } = req.body;
    const data: any = { ...rest };
    if (services !== undefined) {
      if (Array.isArray(services)) {
        data.services = { set: services.map((id: string) => ({ id })) };
      } else {
        data.services = { set: [] };
      }
    }
    if (categories !== undefined) {
      if (Array.isArray(categories)) {
        data.categories = { set: categories.map((id: string) => ({ id })) };
      } else {
        data.categories = { set: [] };
      }
    }

    const offer = await prisma.offer.update({
      where: { id: req.params.id },
      data,
    });
    if (!offer) { sendError(res, 'Offer not found', 404); return; }
    sendSuccess(res, offer, 'Offer updated');
  } catch (error: any) {
    logger.error(`Update offer error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const deleteOffer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const offer = await prisma.offer.delete({ where: { id: req.params.id } });
    if (!offer) { sendError(res, 'Offer not found', 404); return; }
    sendSuccess(res, null, 'Offer deleted');
  } catch (error: any) {
    logger.error(`Delete offer error: ${error.message}`);
    sendError(res, error.message);
  }
};