import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination, parseSort } from '../utils/helpers';
import { logger } from '../utils/logger';

const generateBookingNumber = (): string => {
  const date = new Date();
  const prefix = 'BK';
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const random = Math.floor(100000 + Math.random() * 900000).toString();
  return `${prefix}-${year}${month}-${random}`;
};

const convertSort = (sortBy?: string, sortOrder?: string): Record<string, 'asc' | 'desc'> => {
  const mongoSort = parseSort(sortBy, sortOrder);
  const orderBy: Record<string, 'asc' | 'desc'> = {};
  for (const [key, value] of Object.entries(mongoSort)) {
    orderBy[key] = value === 1 ? 'asc' : 'desc';
  }
  return orderBy;
};

export const createBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { serviceId, date, timeSlot, address, addOnIds, couponCode, paymentMethod, notes } = req.body;

    const service = await prisma.service.findUnique({
      where: { id: serviceId },
      include: { addOns: true },
    });
    if (!service || !service.isActive) {
      sendError(res, 'Service not found or inactive', 404);
      return;
    }

    const customer = await prisma.user.findUnique({ where: { id: req.user!.id } });
    if (!customer) {
      sendError(res, 'User not found', 404);
      return;
    }

    let addOnsTotal = 0;
    const selectedAddOns: { name: string; price: number }[] = [];
    if (addOnIds && addOnIds.length > 0) {
      for (const addOnId of addOnIds) {
        const addOn = service.addOns.find((a) => a.id === addOnId);
        if (addOn) {
          addOnsTotal += addOn.price;
          selectedAddOns.push({ name: addOn.name, price: addOn.price });
        }
      }
    }

    let discountAmount = 0;
    let couponData = { code: '', discount: 0, type: 'fixed' as string };

    if (couponCode) {
      const coupon = await prisma.coupon.findFirst({
        where: {
          code: couponCode.toUpperCase(),
          isActive: true,
          startDate: { lte: new Date() },
          endDate: { gte: new Date() },
        },
      });

      if (coupon && coupon.usedCount < coupon.usageLimit) {
        const baseAmount = service.discountedPrice > 0 ? service.discountedPrice : service.price;
        const subtotal = baseAmount + addOnsTotal;

        if (subtotal >= coupon.minOrderAmount) {
          if (coupon.discountType === 'percentage') {
            discountAmount = (subtotal * coupon.discountValue) / 100;
            if (coupon.maxDiscountAmount > 0) {
              discountAmount = Math.min(discountAmount, coupon.maxDiscountAmount);
            }
          } else {
            discountAmount = Math.min(coupon.discountValue, subtotal);
          }

          couponData = {
            code: coupon.code,
            discount: discountAmount,
            type: coupon.discountType,
          };

          await prisma.coupon.update({
            where: { id: coupon.id },
            data: { usedCount: { increment: 1 } },
          });
        }
      }
    }

    const basePrice = service.discountedPrice > 0 ? service.discountedPrice : service.price;
    const subtotal = basePrice + addOnsTotal;
    const tax = subtotal * 0.05;
    const total = Math.max(0, subtotal + tax - discountAmount);

    const bookingNumber = generateBookingNumber();

    const booking = await prisma.booking.create({
      data: {
        bookingNumber,
        customerId: req.user!.id,
        serviceId,
        categoryId: service.categoryId,
        date: new Date(date),
        timeStart: timeSlot,
        timeEnd: '',
        addrStreet: address || '',
        addrCity: '',
        addrZone: '',
        status: 'pending',
        priceBase: basePrice,
        priceAddOns: addOnsTotal,
        priceDiscount: discountAmount,
        priceTax: Math.round(tax * 100) / 100,
        priceTotal: Math.round(total * 100) / 100,
        couponCode: couponData.code,
        couponDiscount: couponData.discount,
        couponType: couponData.type,
        payMethod: paymentMethod || 'cod',
        payStatus: paymentMethod === 'wallet' ? 'completed' : 'pending',
        notes: notes || '',
        addOns: {
          create: selectedAddOns,
        },
      },
    });

    if (paymentMethod === 'wallet') {
      if (customer.wallet < total) {
        sendError(res, 'Insufficient wallet balance', 400);
        return;
      }

      await prisma.user.update({
        where: { id: customer.id },
        data: { wallet: { decrement: total } },
      });

      await prisma.booking.update({
        where: { id: booking.id },
        data: { payStatus: 'completed', payPaidAt: new Date() },
      });
    }

    await prisma.service.update({
      where: { id: serviceId },
      data: { bookingCount: { increment: 1 } },
    });

    const populatedBooking = await prisma.booking.findUnique({
      where: { id: booking.id },
      include: {
        customer: {
          select: { id: true, name: true, email: true, phone: true },
        },
        service: {
          select: { id: true, name: true, price: true, duration: true, images: true },
        },
      },
    });

    sendSuccess(res, populatedBooking, 'Booking created successfully', 201);
  } catch (error: any) {
    logger.error(`Create booking error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getBookings = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const status = req.query.status as string;
    const sortBy = req.query.sortBy as string;
    const sortOrder = req.query.sortOrder as string;
    const fromDate = req.query.fromDate as string;
    const toDate = req.query.toDate as string;

    const where: any = {};

    if (req.user!.role === 'customer') {
      where.customerId = req.user!.id;
    } else if (req.user!.role === 'seller') {
      where.staffId = req.user!.id;
    }

    if (status) where.status = status;
    if (fromDate || toDate) {
      where.date = {};
      if (fromDate) where.date.gte = new Date(fromDate);
      if (toDate) where.date.lte = new Date(toDate);
    }

    const total = await prisma.booking.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        customer: {
          select: { id: true, name: true, email: true, phone: true, avatar: true },
        },
        service: {
          select: { id: true, name: true, price: true, images: true, coverImage: true },
        },
        staff: {
          select: { id: true, employeeId: true },
        },
      },
      orderBy: convertSort(sortBy, sortOrder),
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, bookings, 'Bookings fetched', 200, pagination);
  } catch (error: any) {
    logger.error(`Get bookings error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getBookingById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
      include: {
        customer: {
          select: { id: true, name: true, email: true, phone: true, avatar: true, address: true },
        },
        service: {
          select: { id: true, name: true, description: true, price: true, duration: true, images: true, addOns: true },
        },
        staff: {
          select: { id: true, employeeId: true },
        },
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
    });

    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    if (req.user!.role === 'customer' && booking.customer.id !== req.user!.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    sendSuccess(res, booking, 'Booking fetched');
  } catch (error: any) {
    logger.error(`Get booking error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateBookingStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, cancellationReason, notes } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id: req.params.id } });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    if (status === 'cancelled' && req.user!.role === 'customer') {
      if (booking.customerId !== req.user!.id) {
        sendError(res, 'You can only cancel your own bookings', 403);
        return;
      }
    }

    if (status === 'completed' && req.user!.role === 'seller') {
      if (!booking.staffId || booking.staffId !== req.user!.id) {
        sendError(res, 'You can only complete your assigned bookings', 403);
        return;
      }
    }

    const data: any = {};
    if (status) data.status = status;
    if (cancellationReason) data.cancellationReason = cancellationReason;
    if (notes) data.notes = notes;

    if (status === 'completed') {
      data.completedAt = new Date();
    }

    if (status === 'cancelled' && booking.payStatus === 'completed') {
      await prisma.user.update({
        where: { id: booking.customerId },
        data: { wallet: { increment: booking.priceTotal } },
      });
      data.payStatus = 'refunded';
    }

    const updated = await prisma.booking.update({
      where: { id: req.params.id },
      data,
    });

    sendSuccess(res, updated, 'Booking updated');
  } catch (error: any) {
    logger.error(`Update booking error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const assignStaff = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { staffId } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id: req.params.id } });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    const employee = await prisma.employee.findUnique({ where: { id: staffId } });
    if (!employee || !employee.isActive) {
      sendError(res, 'Employee not found or inactive', 404);
      return;
    }

    const updated = await prisma.booking.update({
      where: { id: req.params.id },
      data: { staffId, status: 'assigned' },
    });

    sendSuccess(res, updated, 'Staff assigned successfully');
  } catch (error: any) {
    logger.error(`Assign staff error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const rescheduleBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { date, timeSlot } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id: req.params.id } });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    const updated = await prisma.booking.update({
      where: { id: req.params.id },
      data: { date: new Date(date), timeStart: timeSlot, status: 'rescheduled' },
    });

    sendSuccess(res, updated, 'Booking rescheduled');
  } catch (error: any) {
    logger.error(`Reschedule error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const rateBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { rating, review } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id: req.params.id } });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    if (booking.customerId !== req.user!.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    if (booking.status !== 'completed') {
      sendError(res, 'Can only rate completed bookings', 400);
      return;
    }

    if (booking.ratingScore > 0) {
      sendError(res, 'Booking already rated', 400);
      return;
    }

    const updated = await prisma.booking.update({
      where: { id: req.params.id },
      data: { ratingScore: rating, ratingReview: review || '', ratingRatedAt: new Date() },
    });

    const service = await prisma.service.findUnique({ where: { id: booking.serviceId } });
    if (service) {
      const allRatings = await prisma.booking.findMany({
        where: { serviceId: booking.serviceId, ratingScore: { gt: 0 } },
      });
      const avgRating = allRatings.reduce((sum, b) => sum + b.ratingScore, 0) / allRatings.length;
      await prisma.service.update({
        where: { id: booking.serviceId },
        data: {
          rating: Math.round(avgRating * 10) / 10,
          totalReviews: allRatings.length,
        },
      });
    }

    sendSuccess(res, updated, 'Rating submitted');
  } catch (error: any) {
    logger.error(`Rate booking error: ${error.message}`);
    sendError(res, error.message);
  }
};