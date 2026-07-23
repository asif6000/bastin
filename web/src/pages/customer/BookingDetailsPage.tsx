import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookingTimeline } from '@/components/shared/BookingTimeline';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatCurrency } from '@/lib/utils';
import { ChevronLeft, MapPin, Calendar, Clock, User, Phone, FileText, Star } from 'lucide-react';
import type { Booking } from '@/types';

const booking: Booking = {
  id: 'b1', booking_code: 'BK-001', service_id: '1', customer_id: 'c1',
  customer: { id: 'c1', name: 'John Doe', email: 'john@example.com', phone: '+1 555-0000', role: 'customer', is_active: true, created_at: '', updated_at: '' },
  status: 'in_progress', payment_status: 'paid',
  scheduled_date: '2024-01-15', scheduled_time: '10:00',
  address: { id: 'a1', user_id: 'c1', label: 'Home', address_line: '123 Main St, Apt 4B', city: 'New York', pincode: '10001', is_default: true },
  add_ons: [{ id: 'a1', service_id: '1', name: 'Deep Cleaning', price: 299 }],
  subtotal: 1298, tax: 65, total: 1363, payment_method: 'card', coupon_discount: 0,
  service: { id: '1', name: 'AC Installation & Repair', category_id: '1', price: 999, duration: 60, image_urls: [], tags: [], is_active: true, rating: 4.8, review_count: 234, booking_count: 1200, created_at: '', description: '' },
  created_at: '2024-01-14T10:00:00Z', updated_at: '2024-01-15T09:00:00Z',
};

export default function BookingDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Booking Details</h1>
            <p className="text-sm text-secondary-400">#{booking.booking_code}</p>
          </div>
          <StatusBadge status={booking.status} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Service Info</h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-500/10">
                  <FileText className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white">{booking.service?.name}</h3>
                  <p className="text-sm text-secondary-400">{booking.service?.duration} min</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-secondary-400" />
                  <span>{new Date(booking.scheduled_date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-secondary-400" />
                  <span>{booking.scheduled_time}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-secondary-400 mt-0.5" />
                  <span>{booking.address.address_line}, {booking.address.city} - {booking.address.pincode}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Price Breakdown</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary-400">Service Price</span>
                  <span>{formatCurrency(booking.service?.price || 0)}</span>
                </div>
                {booking.add_ons.map((addon) => (
                  <div key={addon.id} className="flex justify-between">
                    <span className="text-secondary-400">{addon.name}</span>
                    <span>+{formatCurrency(addon.price)}</span>
                  </div>
                ))}
                <div className="flex justify-between">
                  <span className="text-secondary-400">Tax</span>
                  <span>{formatCurrency(booking.tax)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t font-bold">
                  <span>Total</span>
                  <span className="text-primary-600">{formatCurrency(booking.total)}</span>
                </div>
              </div>
            </Card>

            {booking.status === 'completed' && (
              <Button
                onClick={() => navigate(`/bookings/${id}/review`)}
                className="w-full"
                variant="outline"
                icon={<Star className="h-4 w-4" />}
              >
                Rate This Service
              </Button>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <Card className="p-6">
              <BookingTimeline currentStatus={booking.status} />
            </Card>

            {booking.customer && (
              <Card className="p-6">
                <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Customer</h2>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-500/10 text-primary-600 font-semibold">
                    {booking.customer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-secondary-900 dark:text-white">{booking.customer.name}</p>
                    <p className="text-xs text-secondary-400">{booking.customer.email}</p>
                  </div>
                </div>
                <a href={`tel:${booking.customer.phone}`} className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400">
                  <Phone className="h-4 w-4" /> {booking.customer.phone}
                </a>
              </Card>
            )}

            <Button variant="outline" className="w-full" icon={<FileText className="h-4 w-4" />}>
              View Invoice
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
