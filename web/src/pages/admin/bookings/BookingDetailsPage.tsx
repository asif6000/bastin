import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { BookingTimeline } from '@/components/shared/BookingTimeline';
import { formatCurrency } from '@/lib/utils';
import { ChevronLeft, User, Calendar, Clock, MapPin, Phone, Mail, FileText, Star } from 'lucide-react';

const booking = null as { id: string; booking_code: string; customer: { name: string; email: string; phone: string }; service: { name: string; duration: number; price: number }; status: 'in_progress' | 'completed' | 'pending' | 'cancelled'; scheduled_date: string; scheduled_time: string; address: { address_line: string; city: string; pincode: string }; subtotal: number; tax: number; total: number; payment_method: string; add_ons: { name: string; price: number }[]; created_at: string; employee: { name: string; role: string; phone: string }; rating: number | null } | null;

export default function BookingDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  if (!booking) {
    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 mb-4">
            <ChevronLeft className="h-4 w-4" /> Back
          </button>
          <div className="text-center py-20 text-secondary-400">Booking not found</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 mb-4">
          <ChevronLeft className="h-4 w-4" /> Back
        </button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Booking Details</h1>
            <p className="text-sm text-secondary-400 font-mono">#{booking.booking_code}</p>
          </div>
          <StatusBadge status={booking.status} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Customer Information</h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 font-bold text-xl">
                  {booking.customer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{booking.customer.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-secondary-400 mt-1">
                    <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{booking.customer.email}</span>
                    <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{booking.customer.phone}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-secondary-400 mt-0.5" />
                <span>{booking.address.address_line}, {booking.address.city} - {booking.address.pincode}</span>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Service Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Service</span>
                  <span className="font-medium">{booking.service.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Duration</span>
                  <span className="font-medium">{booking.service.duration} min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Date & Time</span>
                  <span className="font-medium">{booking.scheduled_date} at {booking.scheduled_time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Payment Method</span>
                  <span className="font-medium capitalize">{booking.payment_method}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Price Breakdown</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-secondary-400">Service Price</span><span>{formatCurrency(booking.service.price)}</span></div>
                {booking.add_ons.map((a, i) => (
                  <div key={i} className="flex justify-between"><span className="text-secondary-400">{a.name}</span><span>+{formatCurrency(a.price)}</span></div>
                ))}
                <div className="flex justify-between"><span className="text-secondary-400">Tax</span><span>{formatCurrency(booking.tax)}</span></div>
                <div className="flex justify-between pt-2 border-t font-bold"><span>Total</span><span className="text-primary-600">{formatCurrency(booking.total)}</span></div>
              </div>
            </Card>

            {booking.employee && (
              <Card className="p-6">
                <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Assigned Staff</h2>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-500/10 text-primary-600 font-semibold">MJ</div>
                  <div>
                    <h3 className="font-semibold">{booking.employee.name}</h3>
                    <p className="text-sm text-secondary-400 capitalize">{booking.employee.role}</p>
                  </div>
                  <a href={`tel:${booking.employee.phone}`} className="ml-auto text-sm text-primary-600 flex items-center gap-1">
                    <Phone className="h-4 w-4" /> {booking.employee.phone}
                  </a>
                </div>
              </Card>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <Card className="p-6">
              <BookingTimeline currentStatus={booking.status} />
            </Card>
            <Card className="p-6">
              <Button variant="outline" className="w-full" icon={<FileText className="h-4 w-4" />}>View Invoice</Button>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
