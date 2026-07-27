import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { StatsCard } from '@/components/ui/stats-card';
import { formatCurrency } from '@/lib/utils';
import { Briefcase, Clock, DollarSign, Calendar } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Seller Dashboard</h1>
        <p className="text-sm text-secondary-400 mt-1">Your performance overview</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Today's Earnings" value={formatCurrency(0)} icon={<DollarSign className="h-5 w-5" />} variant="success" />
        <StatsCard title="Completed Jobs" value={0} icon={<Briefcase className="h-5 w-5" />} variant="primary" />
        <StatsCard title="Rating" value="0.0" icon={<Briefcase className="h-5 w-5" />} variant="warning" subtitle="No reviews yet" />
        <StatsCard title="Hours Today" value="0" icon={<Clock className="h-5 w-5" />} variant="info" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Today's Jobs</h2>
            <div className="text-center py-8 text-secondary-400 text-sm">No jobs scheduled today</div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Calendar</h2>
          <div className="text-center p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/50">
            <Calendar className="h-8 w-8 text-secondary-400 mx-auto mb-2" />
            <p className="text-sm text-secondary-500">No jobs scheduled today</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
