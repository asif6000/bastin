import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WalletCard } from '@/components/shared/WalletCard';
import { Card } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const transactions = [
  { id: 't1', type: 'credit', amount: 245, description: 'AC Repair payment', date: '2024-01-15' },
  { id: 't2', type: 'credit', amount: 180, description: 'Plumbing payment', date: '2024-01-14' },
  { id: 't3', type: 'debit', amount: 500, description: 'Withdrawal', date: '2024-01-13' },
];

export default function WalletPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Wallet</h1>
        <p className="text-sm text-secondary-400 mt-1">Manage your earnings</p>
      </motion.div>

      <WalletCard
        balance={4250}
        onAddMoney={() => navigate('/seller/withdraw')}
        onWithdraw={() => navigate('/seller/withdraw')}
      />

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
