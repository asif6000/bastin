import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const createCoupon = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const existing = await prisma.coupon.findUnique({ where: { code: req.body.code.toUpperCase() } });
    if (existing) {
      sendError(res, 'Coupon code already exists', 409);
      return;
    }

    const data = { ...req.body, code: req.body.code.toUpperCase() };
    const coupon = await prisma.coupon.create({ data });
    sendSuccess(res, coupon, 'Coupon created', 201);
  } catch (error: any) {
    logger.error(`Create coupon error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getCoupons = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const where: any = {};
    if (req.query.isActive !== undefined) where.isActive = req.query.isActive === 'true';

    const total = await prisma.coupon.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const coupons = await prisma.coupon.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, coupons, 'Coupons fetched', 200, pagination);
  } catch (error: any) {
    logger.error(`Get coupons error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getCouponById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const coupon = await prisma.coupon.findUnique({ where: { id: req.params.id } });
    if (!coupon) { sendError(res, 'Coupon not found', 404); return; }
    sendSuccess(res, coupon, 'Coupon fetched');
  } catch (error: any) {
    logger.error(`Get coupon error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateCoupon = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const data = { ...req.body };
    if (data.code) data.code = data.code.toUpperCase();

    const coupon = await prisma.coupon.update({
      where: { id: req.params.id },
      data,
    });
    if (!coupon) { sendError(res, 'Coupon not found', 404); return; }
    sendSuccess(res, coupon, 'Coupon updated');
  } catch (error: any) {
    logger.error(`Update coupon error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const deleteCoupon = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const coupon = await prisma.coupon.delete({ where: { id: req.params.id } });
    if (!coupon) { sendError(res, 'Coupon not found', 404); return; }
    sendSuccess(res, null, 'Coupon deleted');
  } catch (error: any) {
    logger.error(`Delete coupon error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const validateCoupon = async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, serviceId, totalAmount } = req.body;

    const coupon = await prisma.coupon.findFirst({
      where: {
        code: code.toUpperCase(),
        isActive: true,
        startDate: { lte: new Date() },
        endDate: { gte: new Date() },
      },
    });

    if (!coupon) { sendError(res, 'Invalid or expired coupon', 400); return; }

    if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
      sendError(res, 'Coupon usage limit reached', 400);
      return;
    }

    if (totalAmount < coupon.minOrderAmount) {
      sendError(res, `Minimum order amount is ${coupon.minOrderAmount}`, 400);
      return;
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = (totalAmount * coupon.discountValue) / 100;
      if (coupon.maxDiscountAmount > 0) discount = Math.min(discount, coupon.maxDiscountAmount);
    } else {
      discount = Math.min(coupon.discountValue, totalAmount);
    }

    const finalAmount = Math.max(0, totalAmount - discount);

    sendSuccess(res, {
      coupon: { code: coupon.code, discountType: coupon.discountType, discountValue: coupon.discountValue },
      discount: Math.round(discount * 100) / 100,
      originalAmount: totalAmount,
      finalAmount: Math.round(finalAmount * 100) / 100,
    }, 'Coupon validated');
  } catch (error: any) {
    logger.error(`Validate coupon error: ${error.message}`);
    sendError(res, error.message);
  }
};