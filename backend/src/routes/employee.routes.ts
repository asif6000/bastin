import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { z } from 'zod';
import { validateBody } from '../middleware/validate';
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  markAttendance,
  getAttendance,
  updatePerformance,
  updateSalary,
} from '../controllers/employee.controller';

const router = Router();

const createEmployeeSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(['staff', 'technician', 'driver', 'supervisor']),
  salary: z.object({
    base: z.number().min(0).optional().default(0),
    overtime: z.number().min(0).optional().default(0),
    bonus: z.number().min(0).optional().default(0),
    deductions: z.number().min(0).optional().default(0),
    total: z.number().min(0).optional().default(0),
  }).optional(),
  skills: z.array(z.string()).optional().default([]),
});

const attendanceSchema = z.object({
  employeeId: z.string().min(1),
  date: z.string().min(1),
  status: z.enum(['present', 'absent', 'late', 'half_day', 'leave']),
  checkIn: z.string().optional().default(''),
  checkOut: z.string().optional().default(''),
  notes: z.string().optional().default(''),
});

const salarySchema = z.object({
  employeeId: z.string().min(1),
  base: z.number().min(0).optional(),
  overtime: z.number().min(0).optional(),
  bonus: z.number().min(0).optional(),
  deductions: z.number().min(0).optional(),
});

const performanceSchema = z.object({
  employeeId: z.string().min(1),
  month: z.string().min(1),
  completedBookings: z.number().min(0).optional(),
  averageRating: z.number().min(0).max(5).optional(),
  totalEarnings: z.number().min(0).optional(),
  feedback: z.string().optional().default(''),
});

router.use(authenticate, authorize('super_admin', 'admin'));

router.post('/', validateBody(createEmployeeSchema), createEmployee);
router.get('/', getEmployees);
router.get('/attendance', getAttendance);
router.post('/attendance', validateBody(attendanceSchema), markAttendance);
router.put('/salary', validateBody(salarySchema), updateSalary);
router.put('/performance', validateBody(performanceSchema), updatePerformance);
router.get('/:id', getEmployeeById);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);

export default router;
