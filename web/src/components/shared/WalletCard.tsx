import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Wallet, Plus, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WalletCardProps {
  balance: number;
  currency?: string;
  onAddMoney?: () => void;
  onWithdraw?: () => void;
  className?: string;
}

export function WalletCard({ balance, currency = 'INR', onAddMoney, onWithdraw, className }: WalletCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-900 p-6 sm:p-8 text-white',
        className
      )}
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Wallet className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-white/70">Wallet Balance</p>
              <p className="text-3xl font-bold tracking-tight">
                {formatCurrency(balance, currency)}
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          {onAddMoney && (
            <Button
              onClick={onAddMoney}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 text-white"
              size="sm"
              icon={<Plus className="h-4 w-4" />}
            >
              Add Money
            </Button>
          )}
          {onWithdraw && (
            <Button
              onClick={onWithdraw}
              variant="ghost"
              size="sm"
              className="text-white/70 hover:text-white hover:bg-white/10"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              Withdraw
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
