import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { BookingTimeline } from '@/components/shared/BookingTimeline';
import { formatCurrency } from '@/lib/utils';
import { ChevronLeft, Phone, MapPin, User, ClipboardList, Play, CheckCircle, Camera, Pen } from 'lucide-react';
import { toast } from 'sonner';

export default function BookingDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleStart = () => toast.success('Service started!');
  const handleComplete = () => toast.success('Service completed!');

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 mb-4">
          <ChevronLeft className="h-4 w-4" /> Back
        </button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Booking Details</h1>
            <p className="text-sm text-secondary-400">#BK-001</p>
          </div>
          <StatusBadge status="accepted" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Customer Information</h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 font-bold text-xl">
                  JD
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-secondary-900 dark:text-white">John Doe</h3>
                  <p className="text-sm text-secondary-400">john@example.com</p>
                  <a href="tel:+1555111111" className="flex items-center gap-1 text-sm text-primary-600 dark:text-primary-400 mt-1">
                    <Phone className="h-3.5 w-3.5" /> +1 (555) 111-1111
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-secondary-400 mt-0.5" />
                <div>
                  <p className="font-medium text-secondary-900 dark:text-white">123 Main St, Apt 4B</p>
                  <p className="text-secondary-400">New York, NY 10001</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Service Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Service</span>
                  <span className="font-medium">AC Repair</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Duration</span>
                  <span className="font-medium">60 min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Amount</span>
                  <span className="font-bold text-primary-600">{formatCurrency(1049)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-400">Special Instructions</span>
                  <span className="font-medium">Please use the service entrance</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Work Photos</h2>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <button key={i} className="aspect-square rounded-2xl border-2 border-dashed border-secondary-300 dark:border-secondary-600 flex items-center justify-center hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-all">
                    <Camera className="h-6 w-6 text-secondary-400" />
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Customer Signature</h2>
              <div className="h-32 rounded-2xl border-2 border-dashed border-secondary-300 dark:border-secondary-600 flex items-center justify-center">
                <Pen className="h-6 w-6 text-secondary-400" />
                <span className="ml-2 text-sm text-secondary-400">Tap to collect signature</span>
              </div>
            </Card>

            <div className="flex gap-3">
              <Button className="flex-1" icon={<Play className="h-4 w-4" />} onClick={handleStart}>
                Start Service
              </Button>
              <Button className="flex-1" variant="success" icon={<CheckCircle className="h-4 w-4" />} onClick={handleComplete}>
                Complete Service
              </Button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <Card className="p-6">
              <BookingTimeline currentStatus="assigned" />
            </Card>

            <Card className="p-6">
              <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" icon={<Phone className="h-4 w-4" />}>
                  Call Customer
                </Button>
                <Button variant="outline" className="w-full justify-start" icon={<MapPin className="h-4 w-4" />}>
                  Get Directions
                </Button>
                <Button variant="outline" className="w-full justify-start" icon={<ClipboardList className="h-4 w-4" />}>
                  View Invoice
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
