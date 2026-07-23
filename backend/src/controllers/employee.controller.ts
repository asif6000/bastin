import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const createEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId, role, salary, skills } = req.body;

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    const existing = await prisma.employee.findUnique({ where: { userId } });
    if (existing) {
      sendError(res, 'Employee already exists for this user', 409);
      return;
    }

    const employeeId = `EMP${Date.now().toString(36).toUpperCase()}`;

    const employee = await prisma.employee.create({
      data: {
        userId,
        role,
        employeeId,
        salaryBase: salary?.base ?? 0,
        salaryOvertime: salary?.overtime ?? 0,
        salaryBonus: salary?.bonus ?? 0,
        salaryDeductions: salary?.deductions ?? 0,
        salaryTotal: salary?.total ?? 0,
        skills: skills || [],
        joiningDate: new Date(),
      },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { role: 'seller' },
    });

    const populated = await prisma.employee.findUnique({
      where: { id: employee.id },
      include: { user: { select: { name: true, email: true, phone: true, avatar: true } } },
    });

    sendSuccess(res, populated, 'Employee created', 201);
  } catch (error: any) {
    logger.error(`Create employee error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getEmployees = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const role = req.query.role as string;
    const isAvailable = req.query.isAvailable as string;

    const where: any = {};
    if (role) where.role = role;
    if (isAvailable !== undefined) where.isAvailable = isAvailable === 'true';

    const total = await prisma.employee.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const employees = await prisma.employee.findMany({
      where,
      include: { user: { select: { name: true, email: true, phone: true, avatar: true, isActive: true } } },
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, employees, 'Employees fetched', 200, pagination);
  } catch (error: any) {
    logger.error(`Get employees error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getEmployeeById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const employee = await prisma.employee.findUnique({
      where: { id: req.params.id },
      include: { user: { select: { name: true, email: true, phone: true, avatar: true, address: true } } },
    });
    if (!employee) {
      sendError(res, 'Employee not found', 404);
      return;
    }
    sendSuccess(res, employee, 'Employee fetched');
  } catch (error: any) {
    logger.error(`Get employee error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { role, salary, skills, isAvailable, isActive } = req.body;
    const updateData: any = {};
    if (role) updateData.role = role;
    if (salary) {
      if (salary.base !== undefined) updateData.salaryBase = salary.base;
      if (salary.overtime !== undefined) updateData.salaryOvertime = salary.overtime;
      if (salary.bonus !== undefined) updateData.salaryBonus = salary.bonus;
      if (salary.deductions !== undefined) updateData.salaryDeductions = salary.deductions;
      if (salary.total !== undefined) updateData.salaryTotal = salary.total;
    }
    if (skills) updateData.skills = skills;
    if (isAvailable !== undefined) updateData.isAvailable = isAvailable;
    if (isActive !== undefined) updateData.isActive = isActive;

    const employee = await prisma.employee.update({
      where: { id: req.params.id },
      data: updateData,
      include: { user: { select: { name: true, email: true, phone: true } } },
    });

    if (!employee) {
      sendError(res, 'Employee not found', 404);
      return;
    }
    sendSuccess(res, employee, 'Employee updated');
  } catch (error: any) {
    logger.error(`Update employee error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const deleteEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const employee = await prisma.employee.update({
      where: { id: req.params.id },
      data: { isActive: false },
    });
    if (!employee) {
      sendError(res, 'Employee not found', 404);
      return;
    }
    sendSuccess(res, null, 'Employee deactivated');
  } catch (error: any) {
    logger.error(`Delete employee error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const markAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId, date, status, checkIn, checkOut, notes } = req.body;

    const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) {
      sendError(res, 'Employee not found', 404);
      return;
    }

    const dateStr = new Date(date).toISOString().split('T')[0];
    const startOfDay = new Date(dateStr + 'T00:00:00.000Z');
    const endOfDay = new Date(dateStr + 'T23:59:59.999Z');

    const existingAttendance = await prisma.attendance.findFirst({
      where: {
        employeeId,
        date: { gte: startOfDay, lte: endOfDay },
      },
    });

    if (existingAttendance) {
      await prisma.attendance.update({
        where: { id: existingAttendance.id },
        data: {
          status: status || existingAttendance.status,
          checkIn: checkIn || existingAttendance.checkIn,
          checkOut: checkOut || existingAttendance.checkOut,
          notes: notes || existingAttendance.notes,
        },
      });
    } else {
      await prisma.attendance.create({
        data: {
          employeeId,
          date: new Date(date),
          status,
          checkIn: checkIn || '',
          checkOut: checkOut || '',
          notes: notes || '',
        },
      });
    }

    const updatedEmployee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { attendance: true },
    });
    sendSuccess(res, updatedEmployee, 'Attendance marked');
  } catch (error: any) {
    logger.error(`Mark attendance error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getAttendance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId, from, to } = req.query;

    const where: any = {};
    if (employeeId) where.id = employeeId;

    const include: any = {
      user: { select: { name: true } },
      attendance: true,
    };

    if (from || to) {
      const attendanceWhere: any = {};
      if (from) attendanceWhere.date = { gte: new Date(from as string) };
      if (to) attendanceWhere.date = { ...(attendanceWhere.date || {}), lte: new Date(to as string) };
      include.attendance = { where: attendanceWhere };
    }

    const employees = await prisma.employee.findMany({ where, include });
    sendSuccess(res, employees, 'Attendance fetched');
  } catch (error: any) {
    logger.error(`Get attendance error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updatePerformance = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId, month, completedBookings, averageRating, totalEarnings, feedback } = req.body;

    const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
    if (!employee) {
      sendError(res, 'Employee not found', 404);
      return;
    }

    const existing = await prisma.performance.findFirst({
      where: { employeeId, month },
    });

    if (existing) {
      await prisma.performance.update({
        where: { id: existing.id },
        data: {
          completedBookings: completedBookings ?? existing.completedBookings,
          averageRating: averageRating ?? existing.averageRating,
          totalEarnings: totalEarnings ?? existing.totalEarnings,
          feedback: feedback ?? existing.feedback,
        },
      });
    } else {
      await prisma.performance.create({
        data: {
          employeeId,
          month,
          completedBookings: completedBookings || 0,
          averageRating: averageRating || 0,
          totalEarnings: totalEarnings || 0,
          feedback: feedback || '',
        },
      });
    }

    const updatedEmployee = await prisma.employee.findUnique({
      where: { id: employeeId },
      include: { performance: true },
    });
    sendSuccess(res, updatedEmployee, 'Performance updated');
  } catch (error: any) {
    logger.error(`Update performance error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateSalary = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { employeeId, base, overtime, bonus, deductions } = req.body;

    const currentEmployee = await prisma.employee.findUnique({ where: { id: employeeId } });
    if (!currentEmployee) {
      sendError(res, 'Employee not found', 404);
      return;
    }

    const salaryBase = base !== undefined ? base : currentEmployee.salaryBase;
    const salaryOvertime = overtime !== undefined ? overtime : currentEmployee.salaryOvertime;
    const salaryBonus = bonus !== undefined ? bonus : currentEmployee.salaryBonus;
    const salaryDeductions = deductions !== undefined ? deductions : currentEmployee.salaryDeductions;
    const salaryTotal = salaryBase + salaryOvertime + salaryBonus - salaryDeductions;

    const updatedEmployee = await prisma.employee.update({
      where: { id: employeeId },
      data: { salaryBase, salaryOvertime, salaryBonus, salaryDeductions, salaryTotal },
    });
    sendSuccess(res, updatedEmployee, 'Salary updated');
  } catch (error: any) {
    logger.error(`Update salary error: ${error.message}`);
    sendError(res, error.message);
  }
};