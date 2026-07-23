import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { WalletCard } from '@/components/shared/WalletCard';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { ArrowUpRight, ArrowDownLeft, Wallet, Plus } from 'lucide-react';
import { toast } from 'sonner';

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  description: string;
  amount: number;
  balance: number;
  timestamp: string;
}

const transactions: Transaction[] = [
  { id: 't1', type: 'credit', description: 'Payment received - AC Installation', amount: 1574, balance: 2574, timestamp: '2024-01-10T14:00:00' },
  { id: 't2', type: 'debit', description: 'Withdrawal to Bank Account', amount: 500, balance: 1000, timestamp: '2024-01-08T10:00:00' },
  { id: 't3', type: 'credit', description: 'Referral Bonus - Friend signed up', amount: 100, balance: 1500, timestamp: '2024-01-05T09:00:00' },
  { id: 't4', type: 'debit', description: 'Payment for Deep Cleaning', amount: 3149, balance: 1400, timestamp: '2024-01-01T12:00:00' },
  { id: 't5', type: 'credit', description: 'Refund - Cancelled Booking', amount: 799, balance: 4549, timestamp: '2023-12-28T16:00:00' },
  { id: 't6', type: 'credit', description: 'Wallet Top-up', amount: 2000, balance: 3750, timestamp: '2023-12-20T11:00:00' },
];

const presetAmounts = [500, 1000, 2000, 5000];

export default function WalletPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [addAmount, setAddAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState('');

  const balance = useMemo(
    () => transactions.reduce((acc, t) => acc + (t.type === 'credit' ? t.amount : -t.amount), 0),
    []
  );

  const handleAddMoney = () => {
    const amount = customAmount ? parseInt(customAmount) : addAmount;
    if (!amount || amount <= 0) { toast.error('Please enter a valid amount'); return; }
    toast.success(`$${amount} added to your wallet`);
    setShowAdd(false);
    setAddAmount(0);
    setCustomAmount('');
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">My Wallet</h1>
          <p className="text-sm text-secondary-400">Manage your balance and transactions</p>
        </div>

        <WalletCard balance={balance} onAddMoney={() => setShowAdd(true)} />

        <div className="mt-8">
          <h2 className="font-semibold text-secondary-900 dark:text-white mb-4">Transaction History</h2>
          {transactions.length > 0 ? (
            <AnimatePresence>
              <div className="space-y-2">
                {transactions.map((tx, i) => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.3 }}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border hover:shadow-soft transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        tx.type === 'credit'
                          ? 'bg-success/10 text-success'
                          : 'bg-danger/10 text-danger'
                      }`}>
                        {tx.type === 'credit' ? (
                          <ArrowDownLeft className="h-5 w-5" />
                        ) : (
                          <ArrowUpRight className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-secondary-900 dark:text-white">{tx.description}</p>
                        <p className="text-xs text-secondary-400">{new Date(tx.timestamp).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${tx.type === 'credit' ? 'text-success' : 'text-danger'}`}>
                        {tx.type === 'credit' ? '+' : '-'}${tx.amount}
                      </p>
                      <p className="text-xs text-secondary-400">${tx.balance}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          ) : (
            <EmptyState
              icon={<Wallet className="h-8 w-8" />}
              title="No transactions yet"
              description="Your transaction history will appear here."
            />
          )}
        </div>

        {/* Add Money Dialog */}
        <Dialog open={showAdd} onClose={() => setShowAdd(false)} title="Add Money" size="sm">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {presetAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => { setAddAmount(amt); setCustomAmount(''); }}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold border-2 transition-all ${
                    addAmount === amt && !customAmount
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10 text-primary-600'
                      : 'border-secondary-200 dark:border-dark-border text-secondary-600 dark:text-secondary-400 hover:border-primary-300'
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 font-medium">$</span>
              <Input
                type="number"
                value={customAmount}
                onChange={(e) => { setCustomAmount(e.target.value); setAddAmount(0); }}
                placeholder="Custom amount"
                className="pl-8"
              />
            </div>
            <Button className="w-full" onClick={handleAddMoney}>
              <Plus className="h-4 w-4 mr-2" />
              Add Money
            </Button>
          </div>
        </Dialog>
      </div>
    </PageTransition>
  );
}
