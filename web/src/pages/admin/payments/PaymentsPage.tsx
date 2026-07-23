import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import type { Payment } from '@/types';

const payments: Payment[] = [
  { id: 'p1', transaction_id: 'TXN-001', booking_id: 'b1', customer_id: 'c1', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, amount: 1049, method: 'card', status: 'success', created_at: '2024-01-15' },
  { id: 'p2', transaction_id: 'TXN-002', booking_id: 'b2', customer_id: 'c2', customer: { id: 'c2', name: 'Jane Smith', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, amount: 629, method: 'wallet', status: 'success', created_at: '2024-01-14' },
  { id: 'p3', transaction_id: 'TXN-003', booking_id: 'b3', customer_id: 'c3', customer: { id: 'c3', name: 'Bob Wilson', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, amount: 3149, method: 'cod', status: 'pending', created_at: '2024-01-13' },
];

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
