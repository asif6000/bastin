import { motion } from 'framer-motion';
import { StatsCard } from '@/components/ui/stats-card';
import { Card } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, CalendarCheck, Users, UserCog, Star, Wrench } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const emptyRevenueData: { month: string; revenue: number }[] = [];
const emptyBookingData: { day: string; bookings: number }[] = [];
const emptyCustomerGrowth: { month: string; customers: number }[] = [];
const emptyTopServices: { name: string; bookings: number; revenue: number }[] = [];
const emptyStaffPerformance: { name: string; completed: number; rating: number }[] = [];

export default function DashboardPage() {

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-sm text-secondary-400 mt-1">Your business at a glance</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Revenue" value={formatCurrency(0)} icon={<DollarSign className="h-5 w-5" />} variant="primary" />
        <StatsCard title="Total Bookings" value={0} icon={<CalendarCheck className="h-5 w-5" />} variant="info" />
        <StatsCard title="Total Customers" value={0} icon={<Users className="h-5 w-5" />} variant="success" />
        <StatsCard title="Active Staff" value={0} icon={<UserCog className="h-5 w-5" />} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Revenue Overview</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={emptyRevenueData}>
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
              <BarChart data={emptyBookingData}>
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
              <AreaChart data={emptyCustomerGrowth}>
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
            {emptyStaffPerformance.map((staff) => (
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
              {emptyTopServices.map((s, i) => (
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
