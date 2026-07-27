import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { StatsCard } from '@/components/ui/stats-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Avatar } from '@/components/ui/avatar';
import { formatCurrency } from '@/lib/utils';
import { ChevronLeft, Mail, Phone, Calendar, DollarSign, Star, ShoppingBag } from 'lucide-react';

const customer = null as { name: string; email: string; phone: string; role: 'customer'; total_bookings: number; total_spent: number; avg_rating: number; created_at: string } | null;

const bookings: { id: string; service: string; status: 'completed' | 'pending'; date: string; amount: number }[] = [];

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  if (!customer) {
    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 mb-4">
            <ChevronLeft className="h-4 w-4" /> Back
          </button>
          <div className="text-center py-20 text-secondary-400">Customer not found</div>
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

        <Card className="p-6">
          <div className="flex items-center gap-6">
            <Avatar name={customer.name} size="xl" />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">{customer.name}</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-secondary-400">
                <span className="flex items-center gap-1"><Mail className="h-4 w-4" />{customer.email}</span>
                <span className="flex items-center gap-1"><Phone className="h-4 w-4" />{customer.phone}</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Joined {new Date(customer.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatsCard title="Total Bookings" value={customer.total_bookings} icon={<ShoppingBag className="h-5 w-5" />} variant="primary" />
          <StatsCard title="Total Spent" value={formatCurrency(customer.total_spent)} icon={<DollarSign className="h-5 w-5" />} variant="success" />
          <StatsCard title="Avg Rating" value={customer.avg_rating} icon={<Star className="h-5 w-5" />} variant="warning" />
        </div>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Booking History</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-secondary-200 dark:border-dark-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-secondary-400 uppercase">Service</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-secondary-400 uppercase">Date</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-secondary-400 uppercase">Status</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-secondary-400 uppercase">Amount</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b border-secondary-100 dark:border-dark-border last:border-0">
                    <td className="py-3 px-4 text-sm font-medium">{b.service}</td>
                    <td className="py-3 px-4 text-sm text-secondary-400">{b.date}</td>
                    <td className="py-3 px-4"><StatusBadge status={b.status} /></td>
                    <td className="py-3 px-4 text-right text-sm font-semibold">{formatCurrency(b.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
