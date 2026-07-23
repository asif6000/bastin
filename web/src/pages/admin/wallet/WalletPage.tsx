import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import { Check, X } from 'lucide-react';
import { toast } from 'sonner';

const transactions = [
  { id: 't1', user: 'John Doe', amount: 1000, type: 'credit', method: 'Card', status: 'completed', date: '2024-01-15' },
  { id: 't2', user: 'Jane Smith', amount: 500, type: 'debit', method: 'Wallet', status: 'pending', date: '2024-01-14' },
  { id: 't3', user: 'Mike Johnson', amount: 2000, type: 'withdrawal', method: 'Bank', status: 'pending', date: '2024-01-13' },
];

export default function WalletPage() {
  const [data, setData] = useState(transactions);

  const handleApprove = (id: string) => {
    setData((p) => p.map((t) => t.id === id ? { ...t, status: 'completed' } : t));
    toast.success('Transaction approved');
  };

  const handleReject = (id: string) => {
    setData((p) => p.map((t) => t.id === id ? { ...t, status: 'failed' } : t));
    toast.success('Transaction rejected');
  };

  const columnHelper = createColumnHelper<typeof transactions[0]>();
  const columns = [
    columnHelper.accessor('user', { header: 'User' }),
    columnHelper.accessor('type', { header: 'Type', cell: (info) => <Badge variant={info.getValue() === 'credit' ? 'success' : info.getValue() === 'debit' ? 'warning' : 'info'} className="capitalize">{info.getValue()}</Badge> }),
    columnHelper.accessor('amount', { header: 'Amount', cell: (info) => formatCurrency(info.getValue()) }),
    columnHelper.accessor('method', { header: 'Method' }),
    columnHelper.accessor('date', { header: 'Date' }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <Badge variant={info.getValue() === 'completed' ? 'success' : info.getValue() === 'pending' ? 'warning' : 'danger'}>{info.getValue()}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      info.row.original.status === 'pending' ? (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => handleApprove(info.row.original.id)}><Check className="h-4 w-4 text-success" /></Button>
          <Button variant="ghost" size="sm" onClick={() => handleReject(info.row.original.id)}><X className="h-4 w-4 text-danger" /></Button>
        </div>
      ) : <span className="text-xs text-secondary-400">-</span>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Wallet Transactions</h1>
        <p className="text-sm text-secondary-400 mb-6">Manage all wallet transactions</p>
        <DataTable columns={columns} data={data} searchColumn="user" />
      </motion.div>
    </div>
  );
}
