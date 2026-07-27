import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import type { Payment } from '@/types';

const payments: Payment[] = [];

export default function PaymentsPage() {
  const [data] = useState(payments);

  const columnHelper = createColumnHelper<Payment>();
  const columns = [
    columnHelper.accessor('transaction_id', { header: 'Transaction ID', cell: (info) => <span className="font-mono font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('customer', { header: 'Customer', cell: (info) => info.getValue()?.name || 'N/A' }),
    columnHelper.accessor('amount', { header: 'Amount', cell: (info) => <span className="font-semibold">{formatCurrency(info.getValue())}</span> }),
    columnHelper.accessor('method', { header: 'Method', cell: (info) => <Badge variant="primary" className="capitalize">{info.getValue()}</Badge> }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <Badge variant={info.getValue() === 'success' ? 'success' : info.getValue() === 'pending' ? 'warning' : 'danger'}>{info.getValue()}</Badge> }),
    columnHelper.accessor('created_at', { header: 'Date' }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Payments</h1>
        <p className="text-sm text-secondary-400 mb-6">View all payment transactions</p>
        <DataTable columns={columns} data={data} searchColumn="customer.name" searchPlaceholder="Search payments..." />
      </motion.div>
    </div>
  );
}
