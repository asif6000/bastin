import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Confetti } from '@/components/shared/Confetti';
import { CheckCircle, Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';

export default function BookingConfirmationPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <>
      <Confetti active />
      <div className="mx-auto max-w-lg px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-success/10"
          >
            <CheckCircle className="h-10 w-10 text-success" />
          </motion.div>

          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">Booking Confirmed!</h1>
          <p className="text-secondary-500 mb-2">Your booking has been placed successfully</p>
          <p className="text-sm font-mono text-primary-600 dark:text-primary-400 mb-8">
            Booking ID: #{id?.slice(0, 8) || 'BK-001'}
          </p>

          <Card className="p-6 text-left mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-secondary-400">Date</p>
                  <p className="text-sm font-semibold text-secondary-900 dark:text-white">Monday, Jan 15, 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-secondary-400">Time</p>
                  <p className="text-sm font-semibold text-secondary-900 dark:text-white">10:00 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-secondary-400">Service Address</p>
                  <p className="text-sm font-semibold text-secondary-900 dark:text-white">123 Main St, New York, NY 10001</p>
                </div>
              </div>
            </div>
          </Card>

          <p className="text-sm text-secondary-400 mb-6">
            Total Amount Paid: <span className="text-lg font-bold text-primary-600">$999</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={() => navigate(`/track/${id}`)} className="flex-1" icon={<ChevronRight className="h-4 w-4" />} iconPosition="right">
              Track Booking
            </Button>
            <Button onClick={() => navigate('/')} variant="outline" className="flex-1">
              Back to Home
            </Button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
