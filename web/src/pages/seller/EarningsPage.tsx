import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Tabs } from '@/components/ui/tabs';
import { formatCurrency } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ArrowUpRight, ArrowDownLeft, Calendar } from 'lucide-react';

const dailyData = [
  { day: 'Mon', earnings: 245 }, { day: 'Tue', earnings: 180 }, { day: 'Wed', earnings: 320 },
  { day: 'Thu', earnings: 290 }, { day: 'Fri', earnings: 410 }, { day: 'Sat', earnings: 350 }, { day: 'Sun', earnings: 0 },
];

const transactions = [
  { id: 't1', type: 'credit', amount: 245, description: 'AC Repair payment', date: '2024-01-15' },
  { id: 't2', type: 'credit', amount: 180, description: 'Plumbing payment', date: '2024-01-14' },
  { id: 't3', type: 'debit', amount: 50, description: 'Commission fee', date: '2024-01-14' },
];

export default function EarningsPage() {
  const [period, setPeriod] = useState('daily');

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Earnings</h1>
        <p className="text-sm text-secondary-400 mt-1">Track your earnings</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-sm text-secondary-400">Today</p>
          <p className="text-2xl font-bold text-success">{formatCurrency(245)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-secondary-400">This Week</p>
          <p className="text-2xl font-bold text-secondary-900 dark:text-white">{formatCurrency(1795)}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-secondary-400">This Month</p>
          <p className="text-2xl font-bold text-secondary-900 dark:text-white">{formatCurrency(6420)}</p>
        </Card>
      </div>

      <Card className="p-6">
        <Tabs
          tabs={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
          ]}
          value={period}
          onChange={setPeriod}
        >
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="earnings" fill="#2563EB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Tabs>
      </Card>

      <Card className="p-6">
        <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Transaction History</h2>
        <div className="space-y-2">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center gap-4 p-3 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tx.type === 'credit' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                {tx.type === 'credit' ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-secondary-900 dark:text-white">{tx.description}</p>
                <p className="text-xs text-secondary-400">{tx.date}</p>
              </div>
              <p className={`text-sm font-semibold ${tx.type === 'credit' ? 'text-success' : 'text-danger'}`}>
                {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
