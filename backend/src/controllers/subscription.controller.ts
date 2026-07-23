import { Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const createPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const plan = await prisma.subscriptionPlan.create({ data: req.body });
    sendSuccess(res, plan, 'Plan created', 201);
  } catch (error: any) { logger.error(`Create plan error: ${error.message}`); sendError(res, error.message); }
};

export const getPlans = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const where: any = {};
    if (req.user!.role === 'customer') where.isActive = true;
    const plans = await prisma.subscriptionPlan.findMany({
      where,
      orderBy: [{ displayOrder: 'asc' }, { price: 'asc' }],
    });
    sendSuccess(res, plans, 'Plans fetched');
  } catch (error: any) { logger.error(`Get plans error: ${error.message}`); sendError(res, error.message); }
};

export const getPlanById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const plan = await prisma.subscriptionPlan.findUnique({ where: { id: req.params.id } });
    if (!plan) { sendError(res, 'Plan not found', 404); return; }
    sendSuccess(res, plan, 'Plan fetched');
  } catch (error: any) { logger.error(`Get plan error: ${error.message}`); sendError(res, error.message); }
};

export const updatePlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const plan = await prisma.subscriptionPlan.update({
      where: { id: req.params.id },
      data: req.body,
    });
    sendSuccess(res, plan, 'Plan updated');
  } catch (error: any) { logger.error(`Update plan error: ${error.message}`); sendError(res, error.message); }
};

export const deletePlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await prisma.subscriptionPlan.delete({ where: { id: req.params.id } });
    sendSuccess(res, null, 'Plan deleted');
  } catch (error: any) { logger.error(`Delete plan error: ${error.message}`); sendError(res, error.message); }
};

export const subscribeToPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { planId, autoRenew } = req.body;

    const plan = await prisma.subscriptionPlan.findUnique({ where: { id: planId } });
    if (!plan || !plan.isActive) { sendError(res, 'Plan not found or inactive', 404); return; }

    const existing = await prisma.userSubscription.findFirst({
      where: { userId: req.user!.id, status: 'active' },
    });
    if (existing) { sendError(res, 'You already have an active subscription', 409); return; }

    const startDate = new Date();
    const endDate = new Date();

    switch (plan.durationUnit) {
      case 'day': endDate.setDate(endDate.getDate() + plan.duration); break;
      case 'week': endDate.setDate(endDate.getDate() + plan.duration * 7); break;
      case 'month': endDate.setMonth(endDate.getMonth() + plan.duration); break;
      case 'year': endDate.setFullYear(endDate.getFullYear() + plan.duration); break;
    }

    const subscription = await prisma.userSubscription.create({
      data: {
        userId: req.user!.id,
        planId,
        startDate,
        endDate,
        autoRenew: autoRenew || false,
        paymentId: `SUB_${Date.now()}`,
      },
    });

    sendSuccess(res, subscription, 'Subscribed successfully', 201);
  } catch (error: any) { logger.error(`Subscribe error: ${error.message}`); sendError(res, error.message); }
};

export const getMySubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const subscription = await prisma.userSubscription.findFirst({
      where: { userId: req.user!.id, status: 'active' },
      include: { plan: true },
    });

    sendSuccess(res, subscription || null, 'Subscription fetched');
  } catch (error: any) { logger.error(`Get subscription error: ${error.message}`); sendError(res, error.message); }
};

export const cancelSubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const sub = await prisma.userSubscription.findFirst({
      where: { id: req.params.id, userId: req.user!.id },
    });
    if (!sub) { sendError(res, 'Subscription not found', 404); return; }

    const subscription = await prisma.userSubscription.update({
      where: { id: req.params.id },
      data: { status: 'cancelled', autoRenew: false },
    });
    sendSuccess(res, subscription, 'Subscription cancelled');
  } catch (error: any) { logger.error(`Cancel subscription error: ${error.message}`); sendError(res, error.message); }
};
