import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const getBalance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
    if (!user) { sendError(res, 'User not found', 404); return; }
    sendSuccess(res, { balance: user.wallet }, 'Balance fetched');
  } catch (error: any) { logger.error(`Get balance error: ${error.message}`); sendError(res, error.message); }
};

export const addMoney = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { amount, method } = req.body;

    if (!amount || amount <= 0) { sendError(res, 'Invalid amount', 400); return; }

    const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
    if (!user) { sendError(res, 'User not found', 404); return; }

    const balanceBefore = user.wallet;

    const updated = await prisma.user.update({
      where: { id: req.user!.id },
      data: { wallet: { increment: amount } },
      select: { wallet: true },
    });

    await prisma.walletTransaction.create({
      data: {
        userId: req.user!.id,
        type: 'credit',
        amount,
        balanceBefore,
        balanceAfter: updated.wallet,
        description: `Added ${amount} via ${method || 'manual'}`,
        reference: `ADD_${Date.now()}`,
        referenceModel: 'Wallet',
      },
    });

    sendSuccess(res, { balance: updated.wallet }, 'Money added');
  } catch (error: any) { logger.error(`Add money error: ${error.message}`); sendError(res, error.message); }
};

export const withdrawMoney = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { amount, method, accountDetails } = req.body;

    if (!amount || amount <= 0) { sendError(res, 'Invalid amount', 400); return; }

    const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
    if (!user) { sendError(res, 'User not found', 404); return; }

    if (user.wallet < amount) { sendError(res, 'Insufficient balance', 400); return; }

    const balanceBefore = user.wallet;

    const updated = await prisma.user.update({
      where: { id: req.user!.id },
      data: { wallet: { decrement: amount } },
      select: { wallet: true },
    });

    await prisma.walletTransaction.create({
      data: {
        userId: req.user!.id,
        type: 'debit',
        amount,
        balanceBefore,
        balanceAfter: updated.wallet,
        description: `Withdrew ${amount} via ${method || 'manual'}`,
        reference: `WD_${Date.now()}`,
        referenceModel: 'Wallet',
      },
    });

    sendSuccess(res, { balance: updated.wallet }, 'Withdrawal successful');
  } catch (error: any) { logger.error(`Withdraw error: ${error.message}`); sendError(res, error.message); }
};

export const getTransactions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const type = req.query.type as string;

    const where: any = { userId: req.user!.id };
    if (type) where.type = type;

    const total = await prisma.walletTransaction.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const transactions = await prisma.walletTransaction.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, transactions, 'Transactions fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get transactions error: ${error.message}`); sendError(res, error.message); }
};

export const getAllTransactions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const total = await prisma.walletTransaction.count();
    const pagination = calculatePagination(page, limit, total);

    const transactions = await prisma.walletTransaction.findMany({
      include: { user: { select: { name: true, email: true, phone: true } } },
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, transactions, 'All transactions fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get all transactions error: ${error.message}`); sendError(res, error.message); }
};
