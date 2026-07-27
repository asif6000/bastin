import { useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PaymentMethodSelector } from '@/components/shared/PaymentMethodSelector';
import { CouponCard } from '@/components/shared/CouponCard';
import { formatCurrency } from '@/lib/utils';
import { Lock, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import { paymentsApi } from '@/api/payments.api';
import type { Coupon } from '@/types';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = 999;
  const discount = appliedCoupon ? 100 : 0;
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = subtotal - discount + tax;

  const handleApplyCoupon = () => {
    toast.success('Coupon applied!');
    setAppliedCoupon({ id: 'c1', code: 'SAVE100', type: 'fixed', value: 100, valid_from: '', valid_until: '', is_active: true, usage_count: 10 });
  };

  const handleRazorpayPayment = useCallback(async () => {
    try {
      const order = await paymentsApi.createRazorpayOrder({ bookingId: bookingId! });

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'HomeServ',
        description: `Booking Payment`,
        order_id: order.orderId,
        prefill: {
          name: order.customerName,
          email: order.customerEmail,
          contact: order.customerPhone,
        },
        theme: { color: '#2563EB' },
        handler: async (response: any) => {
          await paymentsApi.verifyRazorpayPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          toast.success('Payment successful!');
          navigate(`/booking-confirmation/${bookingId}`);
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error: any) {
      toast.error(error?.message || 'Payment failed');
      setIsProcessing(false);
    }
  }, [bookingId, navigate]);

  const handlePay = async () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }
    setIsProcessing(true);

    if (paymentMethod === 'razorpay') {
      await handleRazorpayPayment();
      return;
    }

    setTimeout(() => {
      toast.success('Payment successful!');
      navigate(`/booking-confirmation/${bookingId}`);
    }, 500);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>

        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Promo Code</h2>
              <div className="flex gap-2">
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 rounded-xl border border-secondary-200 dark:border-dark-border bg-white dark:bg-dark-card px-4 py-2.5 text-sm"
                />
                <Button onClick={handleApplyCoupon} variant={appliedCoupon ? 'outline' : 'primary'}>
                  {appliedCoupon ? 'Remove' : 'Apply'}
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Payment Method</h2>
              <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="p-6 sticky top-24">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary-400">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Discount</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-secondary-400">Tax (5%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-secondary-200 dark:border-dark-border">
                  <span className="font-bold text-secondary-900 dark:text-white">Total</span>
                  <span className="text-xl font-bold text-primary-600">{formatCurrency(total)}</span>
                </div>
              </div>
              <Button onClick={handlePay} loading={isProcessing} className="w-full mt-6" size="lg" icon={<Lock className="h-4 w-4" />}>
                Pay {formatCurrency(total)}
              </Button>
              <p className="text-xs text-secondary-400 text-center mt-3">Secured by SSL encryption</p>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
