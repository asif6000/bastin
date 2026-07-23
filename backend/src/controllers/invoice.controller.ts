import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination, generateInvoiceNumber } from '../utils/helpers';
import { generateInvoicePDF, generateInvoiceQR } from '../services/invoice.service';
import { logger } from '../utils/logger';

export const generateInvoice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.body;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        customer: { select: { name: true, email: true, phone: true, address: true } },
        service: { select: { name: true } },
        category: { select: { name: true } },
      },
    });

    if (!booking) { sendError(res, 'Booking not found', 404); return; }

    const existing = await prisma.invoice.findFirst({ where: { bookingId } });
    if (existing) {
      sendSuccess(res, existing, 'Invoice already exists');
      return;
    }

    const invoiceNumber = generateInvoiceNumber();

    const invoice = await prisma.invoice.create({
      data: {
        invoiceNumber,
        bookingId: booking.id,
        customerId: booking.customerId,
        service: booking.service?.name || 'Service',
        date: booking.date,
        amountBase: booking.priceBase,
        amountTotal: booking.priceTotal,
        paymentMethod: booking.payMethod,
        paymentStatus: booking.payStatus,
      },
    });

    try {
      const pdfBuffer = await generateInvoicePDF(invoice, booking);
      const qrData = await generateInvoiceQR(invoice);
      invoice.pdfUrl = '';
      invoice.qrCode = qrData;
      await prisma.invoice.update({
        where: { id: invoice.id },
        data: { pdfUrl: '', qrCode: qrData },
      });
    } catch (err) {
      logger.warn(`PDF generation skipped: ${(err as Error).message}`);
    }

    sendSuccess(res, invoice, 'Invoice generated', 201);
  } catch (error: any) {
    logger.error(`Generate invoice error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getInvoices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const where: any = {};
    if (req.user!.role === 'customer') {
      where.customerId = req.user!.id;
    }

    const total = await prisma.invoice.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const invoices = await prisma.invoice.findMany({
      where,
      include: { customer: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, invoices, 'Invoices fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get invoices error: ${error.message}`); sendError(res, error.message); }
};

export const getInvoiceById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { id: req.params.id },
      include: {
        customer: { select: { name: true, email: true, phone: true, address: true } },
        booking: { select: { bookingNumber: true, date: true, timeStart: true, timeEnd: true, status: true } },
      },
    });

    if (!invoice) { sendError(res, 'Invoice not found', 404); return; }

    if (req.user!.role === 'customer' && invoice.customerId !== req.user!.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    sendSuccess(res, invoice, 'Invoice fetched');
  } catch (error: any) { logger.error(`Get invoice error: ${error.message}`); sendError(res, error.message); }
};

export const downloadInvoicePDF = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { id: req.params.id },
      include: {
        customer: { select: { name: true, email: true, phone: true, address: true } },
        booking: { include: { service: { select: { name: true } } } },
      },
    });

    if (!invoice) { sendError(res, 'Invoice not found', 404); return; }

    const pdfBuffer = await generateInvoicePDF(invoice, invoice.booking as any);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoice.invoiceNumber}.pdf`);
    res.send(pdfBuffer);
  } catch (error: any) {
    logger.error(`Download invoice error: ${error.message}`);
    sendError(res, error.message);
  }
};