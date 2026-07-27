import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';
import { Calendar, Clock, MapPin, Check, X, Play, CheckCircle } from 'lucide-react';
import type { Booking } from '@/types';

const bookings: Booking[] = [];

export default function BookingsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">My Bookings</h1>
        <p className="text-sm text-secondary-400 mt-1">Manage your assigned bookings</p>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'pending', 'accepted', 'in_progress', 'completed'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium capitalize ${
              filter === s ? 'bg-primary-500 text-white' : 'bg-white dark:bg-dark-card text-secondary-600 border border-secondary-200 dark:border-dark-border'
            }`}
          >
            {s === 'in_progress' ? 'In Progress' : s}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((booking) => (
          <motion.div
            key={booking.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-5 hover:shadow-soft-lg transition-shadow cursor-pointer" onClick={() => navigate(`/seller/bookings/${booking.id}`)}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 font-semibold text-lg">
                    {booking.customer?.name?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 dark:text-white">{booking.service?.name}</h3>
                    <p className="text-sm text-secondary-400">{booking.customer?.name}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-secondary-400">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{booking.scheduled_date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{booking.scheduled_time}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{booking.address.address_line}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <p className="text-lg font-bold text-primary-600">{formatCurrency(booking.total)}</p>
                  {booking.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="success" onClick={(e) => { e.stopPropagation(); toast.success('Booking accepted'); }}>
                        <Check className="h-4 w-4" /> Accept
                      </Button>
                      <Button size="sm" variant="danger" onClick={(e) => { e.stopPropagation(); toast.error('Booking rejected'); }}>
                        <X className="h-4 w-4" /> Reject
                      </Button>
                    </div>
                  )}
                  {booking.status === 'confirmed' && (
                    <Button size="sm" onClick={(e) => { e.stopPropagation(); toast.success('Service started'); }}>
                      <Play className="h-4 w-4" /> Start
                    </Button>
                  )}
                  {booking.status === 'in_progress' && (
                    <Button size="sm" variant="success" onClick={(e) => { e.stopPropagation(); toast.success('Service completed'); }}>
                      <CheckCircle className="h-4 w-4" /> Complete
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
