import { Request, Response } from 'express';
import Stripe from 'stripe';
import stripe from '../config/stripe';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { logger } from '../utils/logger';

export const createStripePayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.body;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { service: { select: { name: true } } },
    });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    if (booking.customerId !== req.user!.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.priceTotal * 100),
      currency: 'usd',
      metadata: {
        bookingId: booking.id,
        bookingNumber: booking.bookingNumber,
        userId: req.user!.id,
      },
      description: `Booking ${booking.bookingNumber} - ${booking.service?.name || 'Service'}`,
    });

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId: req.user!.id,
        amount: booking.priceTotal,
        currency: 'usd',
        method: 'stripe',
        status: 'pending',
        transactionId: paymentIntent.id,
        gatewayResponse: paymentIntent as any,
      },
    });

    sendSuccess(res, { clientSecret: paymentIntent.client_secret, paymentIntentId: paymentIntent.id }, 'Payment intent created');
  } catch (error: any) {
    logger.error(`Stripe payment error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const createSslCommerzPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.body;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        customer: { select: { name: true, email: true, phone: true, address: true } },
        service: { select: { name: true } },
      },
    });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    const customer = booking.customer;
    const storeId = process.env.SSLCZ_STORE_ID || '';
    const storePassword = process.env.SSLCZ_STORE_PASSWORD || '';
    const isSandbox = process.env.SSLCZ_SANDBOX === 'true';
    const baseUrl = isSandbox
      ? 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php'
      : 'https://securepay.sslcommerz.com/gwprocess/v4/api.php';

    const transactionId = `SSLCZ_${Date.now()}_${booking.id}`;

    const payload = {
      store_id: storeId,
      store_passwd: storePassword,
      total_amount: booking.priceTotal,
      currency: 'BDT',
      tran_id: transactionId,
      success_url: `${process.env.APP_URL}/api/v1/payment/sslcommerz/success`,
      fail_url: `${process.env.APP_URL}/api/v1/payment/sslcommerz/fail`,
      cancel_url: `${process.env.APP_URL}/api/v1/payment/sslcommerz/cancel`,
      ipn_url: `${process.env.APP_URL}/api/v1/payment/sslcommerz/ipn`,
      cus_name: customer.name,
      cus_email: customer.email,
      cus_phone: customer.phone,
      product_name: `Booking ${booking.bookingNumber}`,
      product_category: 'Home Service',
      product_profile: 'general',
      value_a: booking.id,
      value_b: req.user!.id,
    };

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId: req.user!.id,
        amount: booking.priceTotal,
        currency: 'BDT',
        method: 'sslcommerz',
        status: 'pending',
        transactionId,
      },
    });

    sendSuccess(res, { paymentUrl: baseUrl, payload }, 'SSLCommerz payment initiated');
  } catch (error: any) {
    logger.error(`SSLCommerz payment error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const createRazorpayPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.body;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        customer: { select: { name: true, email: true, phone: true } },
        service: { select: { name: true } },
      },
    });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    if (booking.customerId !== req.user!.id) {
      sendError(res, 'Access denied', 403);
      return;
    }

    const razorpay = (await import('../config/razorpay')).default;

    const amountInPaise = Math.round(booking.priceTotal * 100);
    const receipt = `rcpt_${booking.bookingNumber}_${Date.now()}`;

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt,
      notes: {
        bookingId: booking.id,
        bookingNumber: booking.bookingNumber,
        userId: req.user!.id,
      },
    });

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId: req.user!.id,
        amount: booking.priceTotal,
        currency: 'INR',
        method: 'razorpay',
        status: 'pending',
        transactionId: order.id,
        gatewayResponse: JSON.stringify(order),
      },
    });

    sendSuccess(res, {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      customerName: booking.customer.name,
      customerEmail: booking.customer.email,
      customerPhone: booking.customer.phone,
    }, 'Razorpay order created');
  } catch (error: any) {
    logger.error(`Razorpay payment error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const verifyRazorpayPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const crypto = await import('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      sendError(res, 'Invalid payment signature', 400);
      return;
    }

    await prisma.payment.updateMany({
      where: { transactionId: razorpay_order_id },
      data: {
        status: 'completed',
        transactionId: razorpay_payment_id,
        gatewayResponse: JSON.stringify({ razorpay_order_id, razorpay_payment_id, razorpay_signature }),
      },
    });

    const payment = await prisma.payment.findFirst({ where: { transactionId: razorpay_payment_id } });

    if (payment?.bookingId) {
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data: {
          payStatus: 'completed',
          payTransactionId: razorpay_payment_id,
          payPaidAt: new Date(),
        },
      });
    }

    sendSuccess(res, { status: 'completed', paymentId: razorpay_payment_id }, 'Razorpay payment verified');
  } catch (error: any) {
    logger.error(`Razorpay verification error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const createBkashPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.body;

    sendError(res, 'bKash payment integration coming soon', 501);
  } catch (error: any) {
    logger.error(`bKash payment error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const createNagadPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.body;

    sendError(res, 'Nagad payment integration coming soon', 501);
  } catch (error: any) {
    logger.error(`Nagad payment error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const createWalletPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) {
      sendError(res, 'Booking not found', 404);
      return;
    }

    const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    if (user.wallet < booking.priceTotal) {
      sendError(res, 'Insufficient wallet balance', 400);
      return;
    }

    const balanceBefore = user.wallet;
    const newWallet = user.wallet - booking.priceTotal;
    await prisma.user.update({
      where: { id: user.id },
      data: { wallet: newWallet },
    });

    const walletTransactionId = `WAL_${Date.now()}`;
    await prisma.booking.update({
      where: { id: booking.id },
      data: {
        payMethod: 'wallet',
        payStatus: 'completed',
        payTransactionId: walletTransactionId,
        payPaidAt: new Date(),
      },
    });

    await prisma.walletTransaction.create({
      data: {
        userId: user.id,
        type: 'debit',
        amount: booking.priceTotal,
        balanceBefore,
        balanceAfter: newWallet,
        description: `Payment for booking ${booking.bookingNumber}`,
        reference: booking.id,
        referenceModel: 'Booking',
      },
    });

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        userId: user.id,
        amount: booking.priceTotal,
        currency: 'BDT',
        method: 'wallet',
        status: 'completed',
        transactionId: walletTransactionId,
      },
    });

    const updatedBooking = await prisma.booking.findUnique({
      where: { id: booking.id },
    });

    sendSuccess(res, updatedBooking, 'Wallet payment successful');
  } catch (error: any) {
    logger.error(`Wallet payment error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const confirmPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { paymentIntentId } = req.body;

    const payment = await prisma.payment.findUnique({ where: { transactionId: paymentIntentId } });
    if (!payment) {
      sendError(res, 'Payment not found', 404);
      return;
    }

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status === 'succeeded') {
      await prisma.payment.update({
        where: { id: payment.id },
        data: { status: 'completed' },
      });

      await prisma.booking.update({
        where: { id: payment.bookingId! },
        data: {
          payStatus: 'completed',
          payTransactionId: paymentIntentId,
          payPaidAt: new Date(),
        },
      });

      sendSuccess(res, { status: 'completed' }, 'Payment confirmed');
    } else {
      sendError(res, `Payment status: ${paymentIntent.status}`, 400);
    }
  } catch (error: any) {
    logger.error(`Confirm payment error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const stripeWebhook = async (req: Request, res: Response): Promise<void> => {
  try {
    const sig = req.headers['stripe-signature'] as string;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err: any) {
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        await prisma.payment.updateMany({
          where: { transactionId: paymentIntent.id },
          data: { status: 'completed', gatewayResponse: paymentIntent as any },
        });
        await prisma.booking.update({
          where: { id: paymentIntent.metadata.bookingId },
          data: {
            payStatus: 'completed',
            payPaidAt: new Date(),
          },
        });
        break;
      }
      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        await prisma.payment.updateMany({
          where: { transactionId: paymentIntent.id },
          data: { status: 'failed', gatewayResponse: paymentIntent as any },
        });
        break;
      }
    }

    res.json({ received: true });
  } catch (error: any) {
    logger.error(`Stripe webhook error: ${error.message}`);
    res.status(500).json({ error: error.message });
  }
};

export const getPaymentHistory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const total = await prisma.payment.count({ where: { userId: req.user!.id } });
    const skip = (page - 1) * limit;
    const pages = Math.ceil(total / limit);

    const payments = await prisma.payment.findMany({
      where: { userId: req.user!.id },
      include: { booking: { select: { bookingNumber: true } } },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    sendSuccess(res, payments, 'Payments fetched', 200, {
      page,
      limit,
      total,
      pages,
    });
  } catch (error: any) {
    logger.error(`Payment history error: ${error.message}`);
    sendError(res, error.message);
  }
};