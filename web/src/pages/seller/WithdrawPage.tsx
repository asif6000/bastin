import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { formatCurrency } from '@/lib/utils';
import { WalletCard } from '@/components/shared/WalletCard';
import { ArrowLeft, Banknote, Smartphone, Building2, Wallet, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';

export default function WithdrawPage() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bank');

  const handleWithdraw = () => {
    if (!amount || Number(amount) < 100) {
      toast.error('Minimum withdrawal is ' + formatCurrency(100));
      return;
    }
    toast.success(`Withdrawal of ${formatCurrency(Number(amount))} initiated!`);
    navigate('/seller/wallet');
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-secondary-500 hover:text-secondary-700 mb-4">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Withdraw Funds</h1>
        <p className="text-sm text-secondary-400 mt-1">Transfer your earnings</p>
      </motion.div>

      <WalletCard balance={4250} />

      <Card className="p-6">
        <div className="space-y-5">
          <Input
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            icon={<Wallet className="h-4 w-4" />}
            helperText={`Available balance: ${formatCurrency(4250)}`}
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-secondary-700 dark:text-secondary-300">
              Withdrawal Method
            </label>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { id: 'bank', label: 'Bank Transfer', icon: Building2 },
                { id: 'upi', label: 'UPI', icon: Smartphone },
                { id: 'wallet', label: 'E-Wallet', icon: Wallet },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    method === m.id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                      : 'border-secondary-200 dark:border-dark-border hover:border-primary-300'
                  }`}
                >
                  <m.icon className="h-6 w-6 mx-auto mb-1 text-secondary-500" />
                  <p className="text-xs font-medium text-secondary-700 dark:text-secondary-300">{m.label}</p>
                </button>
              ))}
            </div>
            {method === 'bank' && (
              <div className="space-y-3">
                <Input placeholder="Account Holder Name" />
                <Input placeholder="Account Number" />
                <Input placeholder="IFSC Code" />
              </div>
            )}
            {method === 'upi' && (
              <Input placeholder="UPI ID (e.g., name@upi)" />
            )}
            {method === 'wallet' && (
              <Input placeholder="Wallet ID" />
            )}
          </div>

          <Button onClick={handleWithdraw} className="w-full" size="lg" icon={<ArrowUpRight className="h-4 w-4" />}>
            Withdraw {amount ? formatCurrency(Number(amount)) : ''}
          </Button>
        </div>
      </Card>
    </div>
  );
}
