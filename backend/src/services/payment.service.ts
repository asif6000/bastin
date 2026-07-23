import Stripe from 'stripe';
import stripe from '../config/stripe';
import prisma from '../config/prisma';
import { logger } from '../utils/logger';

export const processStripePayment = async (bookingId: string, userId: string): Promise<{ clientSecret: string | null; paymentIntentId: string | null }> => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { service: { select: { name: true } } },
    });
    if (!booking) throw new Error('Booking not found');

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.priceTotal * 100),
      currency: 'usd',
      metadata: {
        bookingId: booking.id,
        bookingNumber: booking.bookingNumber,
        userId,
      },
      description: `Booking ${booking.bookingNumber}`,
    });

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId,
        amount: booking.priceTotal,
        currency: 'usd',
        method: 'stripe',
        status: 'pending',
        transactionId: paymentIntent.id,
        gatewayResponse: paymentIntent as any,
      },
    });

    return { clientSecret: paymentIntent.client_secret, paymentIntentId: paymentIntent.id };
  } catch (error: any) {
    logger.error(`Stripe payment processing error: ${error.message}`);
    throw error;
  }
};

export const processSSLCommerz = async (bookingId: string, userId: string): Promise<any> => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { customer: { select: { name: true, email: true, phone: true } } },
    });
    if (!booking) throw new Error('Booking not found');

    const customer = booking.customer;
    const transactionId = `SSLCZ_${Date.now()}_${bookingId}`;
    const isSandbox = process.env.SSLCZ_SANDBOX === 'true';
    const baseUrl = isSandbox
      ? 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php'
      : 'https://securepay.sslcommerz.com/gwprocess/v4/api.php';

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId,
        amount: booking.priceTotal,
        currency: 'BDT',
        method: 'sslcommerz',
        status: 'pending',
        transactionId,
      },
    });

    return {
      paymentUrl: baseUrl,
      transactionId,
      amount: booking.priceTotal,
      customer: { name: customer.name, email: customer.email, phone: customer.phone },
    };
  } catch (error: any) {
    logger.error(`SSLCommerz processing error: ${error.message}`);
    throw error;
  }
};

export const processBkash = async (bookingId: string, userId: string): Promise<any> => {
  try {
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) throw new Error('Booking not found');

    const transactionId = `BKASH_${Date.now()}`;

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId,
        amount: booking.priceTotal,
        currency: 'BDT',
        method: 'bkash',
        status: 'pending',
        transactionId,
      },
    });

    return { transactionId, amount: booking.priceTotal };
  } catch (error: any) {
    logger.error(`bKash processing error: ${error.message}`);
    throw error;
  }
};

export const processNagad = async (bookingId: string, userId: string): Promise<any> => {
  try {
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) throw new Error('Booking not found');

    const transactionId = `NAGAD_${Date.now()}`;

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId,
        amount: booking.priceTotal,
        currency: 'BDT',
        method: 'nagad',
        status: 'pending',
        transactionId,
      },
    });

    return { transactionId, amount: booking.priceTotal };
  } catch (error: any) {
    logger.error(`Nagad processing error: ${error.message}`);
    throw error;
  }
};

export const processCOD = async (bookingId: string, userId: string): Promise<any> => {
  try {
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) throw new Error('Booking not found');

    const payment = await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId,
        amount: booking.priceTotal,
        currency: 'BDT',
        method: 'cod',
        status: 'pending',
        transactionId: `COD_${Date.now()}`,
      },
    });

    await prisma.booking.update({
      where: { id: bookingId },
      data: { payMethod: 'cod', payStatus: 'pending' },
    });

    return payment;
  } catch (error: any) {
    logger.error(`COD processing error: ${error.message}`);
    throw error;
  }
};

export const processWalletPayment = async (bookingId: string, userId: string): Promise<any> => {
  try {
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) throw new Error('Booking not found');

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new Error('User not found');
    if (user.wallet < booking.priceTotal) throw new Error('Insufficient wallet balance');

    const balanceBefore = user.wallet;

    await prisma.user.update({
      where: { id: userId },
      data: { wallet: { decrement: booking.priceTotal } },
    });

    const updatedUser = await prisma.user.findUnique({ where: { id: userId } });

    const txId = `WAL_${Date.now()}`;
    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        payMethod: 'wallet',
        payStatus: 'completed',
        payTransactionId: txId,
        payPaidAt: new Date(),
      },
    });

    await prisma.walletTransaction.create({
      data: {
        userId,
        type: 'debit',
        amount: booking.priceTotal,
        balanceBefore,
        balanceAfter: updatedUser!.wallet,
        description: `Payment for booking ${booking.bookingNumber}`,
        reference: booking.id,
        referenceModel: 'Booking',
      },
    });

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId,
        amount: booking.priceTotal,
        currency: 'BDT',
        method: 'wallet',
        status: 'completed',
        transactionId: txId,
      },
    });

    return booking;
  } catch (error: any) {
    logger.error(`Wallet payment error: ${error.message}`);
    throw error;
  }
};

export const refundPayment = async (
  paymentId: string,
  amount: number,
  reason: string
): Promise<boolean> => {
  try {
    const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
    if (!payment) throw new Error('Payment not found');

    if (payment.method === 'stripe' && payment.transactionId?.startsWith('pi_')) {
      await stripe.refunds.create({
        payment_intent: payment.transactionId,
        amount: Math.round(amount * 100),
      });
    }

    const newStatus = amount === payment.amount ? 'refunded' : 'partially_refunded';

    await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: newStatus,
        refundAmount: amount,
        refundReason: reason,
        refundedAt: new Date(),
      },
    });

    if (payment.bookingId) {
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data: { payStatus: newStatus },
      });
    }

    return true;
  } catch (error: any) {
    logger.error(`Refund error: ${error.message}`);
    return false;
  }
};