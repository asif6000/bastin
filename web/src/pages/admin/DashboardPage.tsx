import { useState } from 'react';
import { motion } from 'framer-motion';
import { StatsCard } from '@/components/ui/stats-card';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, CalendarCheck, Users, UserCog, TrendingUp, Star, Wrench } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 45000 }, { month: 'Feb', revenue: 52000 }, { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 }, { month: 'May', revenue: 58000 }, { month: 'Jun', revenue: 72000 },
  { month: 'Jul', revenue: 68000 }, { month: 'Aug', revenue: 75000 }, { month: 'Sep', revenue: 82000 },
  { month: 'Oct', revenue: 78000 }, { month: 'Nov', revenue: 85000 }, { month: 'Dec', revenue: 92000 },
];

const bookingData = [
  { day: 'Mon', bookings: 45 }, { day: 'Tue', bookings: 52 }, { day: 'Wed', bookings: 38 },
  { day: 'Thu', bookings: 61 }, { day: 'Fri', bookings: 55 }, { day: 'Sat', bookings: 72 }, { day: 'Sun', bookings: 28 },
];

const customerGrowth = [
  { month: 'Jan', customers: 1200 }, { month: 'Mar', customers: 1800 }, { month: 'May', customers: 2400 },
  { month: 'Jul', customers: 3100 }, { month: 'Sep', customers: 3900 }, { month: 'Nov', customers: 4500 },
];

const topServices = [
  { name: 'AC Repair', bookings: 456, revenue: 456000 },
  { name: 'Deep Cleaning', bookings: 389, revenue: 389000 },
  { name: 'Plumbing', bookings: 345, revenue: 276000 },
  { name: 'Electrical', bookings: 278, revenue: 250200 },
  { name: 'Painting', bookings: 234, revenue: 421200 },
];

const staffPerformance = [
  { name: 'Mike J.', completed: 142, rating: 4.9 },
  { name: 'Sarah K.', completed: 128, rating: 4.8 },
  { name: 'Tom W.', completed: 115, rating: 4.7 },
  { name: 'Lucy P.', completed: 98, rating: 4.6 },
  { name: 'Alex R.', completed: 87, rating: 4.5 },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-sm text-secondary-400 mt-1">Your business at a glance</p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 rounded-3xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Revenue" value={formatCurrency(824500)} icon={<DollarSign className="h-5 w-5" />} variant="primary" trend={12.5} trendLabel="vs last month" />
          <StatsCard title="Total Bookings" value={2456} icon={<CalendarCheck className="h-5 w-5" />} variant="info" trend={8.2} />
          <StatsCard title="Total Customers" value={4520} icon={<Users className="h-5 w-5" />} variant="success" trend={15.3} />
          <StatsCard title="Active Staff" value={48} icon={<UserCog className="h-5 w-5" />} variant="warning" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Revenue Overview</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="url(#revenueGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Daily Bookings</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#2563EB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Customer Growth</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={customerGrowth}>
                <defs>
                  <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="customers" stroke="#10B981" fill="url(#customerGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Staff Performance</h2>
          <div className="space-y-3">
            {staffPerformance.map((staff) => (
              <div key={staff.name} className="flex items-center gap-3 p-3 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-500/10 text-primary-600 font-semibold text-sm">
                  {staff.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-secondary-900 dark:text-white">{staff.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-xs"><Star className="h-3 w-3 text-warning fill-current" />{staff.rating}</span>
                      <span className="text-xs text-secondary-400">{staff.completed} jobs</span>
                    </div>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-secondary-200 dark:bg-secondary-700 overflow-hidden">
                    <div className="h-full rounded-full bg-primary-500" style={{ width: `${(staff.completed / 142) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Top Services</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-secondary-200 dark:border-dark-border">
                <th className="text-left py-3 px-4 text-xs font-semibold text-secondary-400 uppercase">Service</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-secondary-400 uppercase">Bookings</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-secondary-400 uppercase">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topServices.map((s, i) => (
                <tr key={s.name} className="border-b border-secondary-100 dark:border-dark-border last:border-0">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-secondary-400 w-5">{i + 1}</span>
                      <Wrench className="h-4 w-4 text-secondary-400" />
                      <span className="text-sm font-medium text-secondary-900 dark:text-white">{s.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right text-sm font-medium">{s.bookings}</td>
                  <td className="py-3 px-4 text-right text-sm font-semibold text-primary-600">{formatCurrency(s.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
