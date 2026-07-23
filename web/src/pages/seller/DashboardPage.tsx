import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { StatsCard } from '@/components/ui/stats-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatCurrency } from '@/lib/utils';
import { Briefcase, Star, Clock, DollarSign, Calendar } from 'lucide-react';

const todayJobs = [
  { id: '1', customer: 'John Doe', service: 'AC Repair', time: '10:00 AM', status: 'pending' as const, address: '123 Main St' },
  { id: '2', customer: 'Jane Smith', service: 'Plumbing', time: '2:00 PM', status: 'accepted' as const, address: '456 Park Ave' },
  { id: '3', customer: 'Bob Wilson', service: 'Electrical', time: '4:30 PM', status: 'in_progress' as const, address: '789 Oak Rd' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Seller Dashboard</h1>
        <p className="text-sm text-secondary-400 mt-1">Welcome back, Mike!</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Today's Earnings" value={formatCurrency(245)} icon={<DollarSign className="h-5 w-5" />} variant="success" />
        <StatsCard title="Completed Jobs" value={12} icon={<Briefcase className="h-5 w-5" />} variant="primary" trend={15} />
        <StatsCard title="Rating" value="4.9" icon={<Star className="h-5 w-5" />} variant="warning" subtitle="From 342 reviews" />
        <StatsCard title="Hours Today" value="6.5" icon={<Clock className="h-5 w-5" />} variant="info" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Today's Jobs</h2>
            <div className="space-y-3">
              {todayJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/50">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 font-semibold">
                      {job.customer.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-secondary-900 dark:text-white">{job.customer}</p>
                      <p className="text-xs text-secondary-400">{job.service} - {job.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-secondary-400">{job.time}</span>
                    <StatusBadge status={job.status} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Calendar</h2>
          <div className="text-center p-4 rounded-2xl bg-secondary-50 dark:bg-secondary-800/50">
            <Calendar className="h-8 w-8 text-secondary-400 mx-auto mb-2" />
            <p className="text-sm text-secondary-500">3 jobs scheduled today</p>
            <p className="text-xs text-secondary-400 mt-1">Next: AC Repair at 10:00 AM</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
