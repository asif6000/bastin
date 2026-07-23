import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { StatsCard } from '@/components/ui/stats-card';
import { formatCurrency } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, DollarSign, CalendarCheck, Users, UserCog } from 'lucide-react';
import { toast } from 'sonner';

const monthlyRevenue = [
  { month: 'Jan', revenue: 45000, bookings: 320 }, { month: 'Feb', revenue: 52000, bookings: 380 },
  { month: 'Mar', revenue: 48000, bookings: 340 }, { month: 'Apr', revenue: 61000, bookings: 420 },
];

export default function ReportsPage() {
  const [tab, setTab] = useState('revenue');

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Reports</h1>
            <p className="text-sm text-secondary-400">Business analytics & reports</p>
          </div>
          <Button variant="outline" icon={<Download className="h-4 w-4" />} onClick={() => toast.success('Report exported')}>Export</Button>
        </div>

        <Tabs
          tabs={[
            { value: 'revenue', label: 'Revenue' },
            { value: 'bookings', label: 'Bookings' },
            { value: 'customers', label: 'Customers' },
            { value: 'employees', label: 'Employees' },
          ]}
          value={tab}
          onChange={setTab}
          variant="pills"
        >
          {tab === 'revenue' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatsCard title="Total Revenue" value={formatCurrency(824500)} icon={<DollarSign className="h-5 w-5" />} variant="primary" />
                <StatsCard title="Monthly Avg" value={formatCurrency(68708)} icon={<DollarSign className="h-5 w-5" />} variant="success" />
                <StatsCard title="Growth" value="+12.5%" icon={<DollarSign className="h-5 w-5" />} variant="info" />
              </div>
              <Card className="p-6">
                <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Monthly Revenue</h2>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#2563EB" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          )}
          {tab === 'bookings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatsCard title="Total Bookings" value={2456} icon={<CalendarCheck className="h-5 w-5" />} variant="primary" />
                <StatsCard title="Completed" value={2134} icon={<CalendarCheck className="h-5 w-5" />} variant="success" />
                <StatsCard title="Cancelled" value={322} icon={<CalendarCheck className="h-5 w-5" />} variant="danger" />
              </div>
            </div>
          )}
          {tab === 'customers' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatsCard title="Total Customers" value={4520} icon={<Users className="h-5 w-5" />} variant="primary" />
                <StatsCard title="New This Month" value={234} icon={<Users className="h-5 w-5" />} variant="success" />
                <StatsCard title="Active Customers" value={1890} icon={<Users className="h-5 w-5" />} variant="info" />
              </div>
            </div>
          )}
          {tab === 'employees' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatsCard title="Total Employees" value={48} icon={<UserCog className="h-5 w-5" />} variant="primary" />
                <StatsCard title="Active Now" value={32} icon={<UserCog className="h-5 w-5" />} variant="success" />
                <StatsCard title="On Leave" value={4} icon={<UserCog className="h-5 w-5" />} variant="warning" />
              </div>
            </div>
          )}
        </Tabs>
      </motion.div>
    </div>
  );
}
