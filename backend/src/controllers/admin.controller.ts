import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { logger } from '../utils/logger';

export const getDashboardStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const totalUsers = await prisma.user.count({ where: { role: 'customer' } });
    const totalEmployees = await prisma.employee.count({ where: { isActive: true } });
    const totalServices = await prisma.service.count();
    const totalBookings = await prisma.booking.count();
    const revenueAgg = await prisma.payment.aggregate({
      where: { status: 'completed' },
      _sum: { amount: true },
    });

    const recentBookings = await prisma.booking.findMany({
      include: {
        customer: { select: { name: true, email: true, phone: true } },
        service: { select: { name: true, price: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    const statusGroups = await prisma.booking.groupBy({
      by: ['status'],
      _count: { id: true },
    });
    const bookingsByStatus = statusGroups.map(g => ({
      _id: g.status,
      count: g._count.id,
    }));

    const bookingsByMonth: any[] = await prisma.$queryRaw`
      SELECT
        to_char("created_at", 'YYYY-MM') as "_id",
        COUNT(*)::int as "count",
        COALESCE(SUM("price_total"), 0)::float as "revenue"
      FROM bookings
      GROUP BY "_id"
      ORDER BY "_id"
      LIMIT 12
    `;

    sendSuccess(res, {
      counts: {
        users: totalUsers,
        employees: totalEmployees,
        services: totalServices,
        bookings: totalBookings,
        revenue: revenueAgg._sum.amount || 0,
      },
      recentBookings,
      bookingsByStatus,
      bookingsByMonth,
    }, 'Dashboard stats fetched');
  } catch (error: any) {
    logger.error(`Dashboard error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getRevenueAnalytics = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const year = parseInt(req.query.year as string) || new Date().getFullYear();

    const monthly: any[] = await prisma.$queryRaw`
      SELECT
        to_char("created_at", 'YYYY-MM') as "_id",
        COALESCE(SUM(amount), 0)::float as "revenue",
        COUNT(*)::int as "count"
      FROM payments
      WHERE status = 'completed'
        AND "created_at" >= ${new Date(`${year}-01-01`)}
        AND "created_at" <= ${new Date(`${year}-12-31`)}
      GROUP BY "_id"
      ORDER BY "_id"
    `;

    const methodGroups = await prisma.payment.groupBy({
      by: ['method'],
      where: { status: 'completed' },
      _sum: { amount: true },
      _count: { id: true },
    });
    const byMethod = methodGroups.map(g => ({
      _id: g.method,
      revenue: g._sum.amount || 0,
      count: g._count.id,
    }));

    sendSuccess(res, { monthly, byMethod }, 'Revenue analytics fetched');
  } catch (error: any) {
    logger.error(`Revenue analytics error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getCustomerGrowth = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const months = parseInt(req.query.months as string) || 12;

    const rawGrowth: any[] = await prisma.$queryRaw`
      SELECT to_char("created_at", 'YYYY-MM') as "month", COUNT(*)::int as "count"
      FROM users
      WHERE role = 'customer'
      GROUP BY "month"
      ORDER BY "month" DESC
      LIMIT ${months}
    `;
    const growth = rawGrowth.reverse().map(r => ({ _id: r.month, count: r.count }));

    const total = await prisma.user.count({ where: { role: 'customer' } });
    const active = await prisma.user.count({ where: { role: 'customer', isActive: true } });

    sendSuccess(res, { growth, total, active }, 'Customer growth fetched');
  } catch (error: any) {
    logger.error(`Customer growth error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getStaffPerformance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const employees = await prisma.employee.findMany({
      where: { isActive: true },
      include: { bookings: true },
    });

    const performance = employees.map(emp => {
      const completed = emp.bookings.filter(b => b.status === 'completed');
      return {
        employeeId: emp.employeeId,
        role: emp.role,
        skills: emp.skills,
        isAvailable: emp.isAvailable,
        totalBookings: emp.bookings.length,
        completedBookings: completed.length,
        averageRating: emp.bookings.length > 0
          ? emp.bookings.reduce((sum, b) => sum + b.ratingScore, 0) / emp.bookings.length
          : 0,
      };
    });

    sendSuccess(res, performance, 'Staff performance fetched');
  } catch (error: any) {
    logger.error(`Staff performance error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const role = req.query.role as string;

    const filter: any = {};
    if (role) filter.role = role;

    const total = await prisma.user.count({ where: filter });
    const skip = (page - 1) * limit;
    const users = await prisma.user.findMany({
      where: filter,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    sendSuccess(res, users, 'Users fetched', 200, {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    });
  } catch (error: any) {
    logger.error(`Get users error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, phone, role, isActive, wallet } = req.body;
    const updateData: any = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (role) updateData.role = role;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (wallet !== undefined) updateData.wallet = wallet;

    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: updateData,
    });

    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    sendSuccess(res, user, 'User updated');
  } catch (error: any) {
    if (error.code === 'P2025') {
      sendError(res, 'User not found', 404);
      return;
    }
    logger.error(`Update user error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const deleteUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { isActive: false },
    });
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }
    sendSuccess(res, null, 'User deactivated');
  } catch (error: any) {
    if (error.code === 'P2025') {
      sendError(res, 'User not found', 404);
      return;
    }
    logger.error(`Delete user error: ${error.message}`);
    sendError(res, error.message);
  }
};