import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { StatsCard } from '@/components/ui/stats-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Avatar } from '@/components/ui/avatar';
import { formatCurrency } from '@/lib/utils';
import { ChevronLeft, Mail, Phone, Calendar, DollarSign, Star, ShoppingBag } from 'lucide-react';

const customer = {
  name: 'John Doe', email: 'john@example.com', phone: '+1 555-1111', role: 'customer' as const,
  total_bookings: 12, total_spent: 12450, avg_rating: 4.5,
  created_at: '2024-01-01',
};

const bookings = [
  { id: 'b1', service: 'AC Repair', status: 'completed' as const, date: '2024-01-15', amount: 1049 },
  { id: 'b2', service: 'Plumbing', status: 'completed' as const, date: '2024-01-10', amount: 629 },
  { id: 'b3', service: 'Deep Cleaning', status: 'pending' as const, date: '2024-01-20', amount: 3149 },
];

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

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
