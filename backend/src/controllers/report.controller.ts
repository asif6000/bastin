import { Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { logger } from '../utils/logger';

export const revenueReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { from, to, method } = req.query;

    const where: any = { status: 'completed' };
    const dateFilter: any = {};
    if (from) dateFilter.gte = new Date(from as string);
    if (to) dateFilter.lte = new Date(to as string);
    if (Object.keys(dateFilter).length > 0) where.createdAt = dateFilter;
    if (method) where.method = method as string;

    const payments = await prisma.payment.findMany({
      where,
      select: { createdAt: true, method: true, amount: true },
      orderBy: { createdAt: 'desc' },
    });

    const grouped: Record<string, any> = {};
    for (const p of payments) {
      const date = p.createdAt.toISOString().split('T')[0];
      const key = `${date}|${p.method}`;
      if (!grouped[key]) {
        grouped[key] = { _id: { date, method: p.method }, revenue: 0, count: 0 };
      }
      grouped[key].revenue += p.amount;
      grouped[key].count++;
    }

    const report = Object.values(grouped);
    const totalRevenue = report.reduce((sum: number, r: any) => sum + r.revenue, 0);
    const totalTransactions = report.reduce((sum: number, r: any) => sum + r.count, 0);

    sendSuccess(res, { report, totalRevenue, totalTransactions }, 'Revenue report');
  } catch (error: any) { logger.error(`Revenue report error: ${error.message}`); sendError(res, error.message); }
};

export const bookingReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { from, to, status } = req.query;

    const where: any = {};
    const dateFilter: any = {};
    if (from) dateFilter.gte = new Date(from as string);
    if (to) dateFilter.lte = new Date(to as string);
    if (Object.keys(dateFilter).length > 0) where.createdAt = dateFilter;
    if (status) where.status = status as string;

    const bookings = await prisma.booking.findMany({
      where,
      select: { createdAt: true, status: true, priceTotal: true },
      orderBy: { createdAt: 'desc' },
    });

    const grouped: Record<string, any> = {};
    for (const b of bookings) {
      const date = b.createdAt.toISOString().split('T')[0];
      const key = `${date}|${b.status}`;
      if (!grouped[key]) {
        grouped[key] = { _id: { status: b.status, date }, count: 0, revenue: 0 };
      }
      grouped[key].count++;
      grouped[key].revenue += b.priceTotal;
    }

    const report = Object.values(grouped);

    sendSuccess(res, report, 'Booking report');
  } catch (error: any) { logger.error(`Booking report error: ${error.message}`); sendError(res, error.message); }
};

export const customerReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      where: { role: 'customer' },
      select: { createdAt: true },
      orderBy: { createdAt: 'asc' },
    });

    const grouped: Record<string, { count: number }> = {};
    for (const u of users) {
      const month = u.createdAt.toISOString().substring(0, 7);
      if (!grouped[month]) {
        grouped[month] = { count: 0 };
      }
      grouped[month].count++;
    }

    const report = Object.entries(grouped).map(([month, data]) => ({
      _id: month,
      count: data.count,
    }));

    const activeCount = await prisma.user.count({ where: { role: 'customer', isActive: true } });
    const totalCount = await prisma.user.count({ where: { role: 'customer' } });

    sendSuccess(res, { growth: report, active: activeCount, total: totalCount }, 'Customer report');
  } catch (error: any) { logger.error(`Customer report error: ${error.message}`); sendError(res, error.message); }
};

export const employeeReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { from, to } = req.query;

    const dateFilter: any = {};
    if (from) dateFilter.gte = new Date(from as string);
    if (to) dateFilter.lte = new Date(to as string);

    const employees = await prisma.employee.findMany({
      where: { isActive: true },
      include: { user: { select: { name: true, email: true, phone: true } } },
    });

    const report = [];
    for (const emp of employees) {
      const bookingWhere: any = { staffId: emp.id, status: 'completed' };
      if (Object.keys(dateFilter).length > 0) bookingWhere.createdAt = dateFilter;

      const completedCount = await prisma.booking.count({ where: bookingWhere });
      const earningsAgg = await prisma.booking.aggregate({
        where: bookingWhere,
        _sum: { priceTotal: true },
      });

      report.push({
        employeeId: emp.employeeId,
        name: emp.user?.name,
        role: emp.role,
        completedBookings: completedCount,
        totalEarnings: earningsAgg._sum.priceTotal || 0,
      });
    }

    sendSuccess(res, report, 'Employee report');
  } catch (error: any) { logger.error(`Employee report error: ${error.message}`); sendError(res, error.message); }
};