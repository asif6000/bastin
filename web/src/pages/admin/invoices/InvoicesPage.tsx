import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import { Download, Printer, Eye } from 'lucide-react';
import { toast } from 'sonner';
import type { Invoice } from '@/types';

const invoices: Invoice[] = [
  { id: 'inv1', invoice_number: 'INV-2024-001', booking_id: 'b1', customer_id: 'c1', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, subtotal: 999, tax: 50, discount: 0, total: 1049, status: 'paid', created_at: '2024-01-15', paid_at: '2024-01-15' },
  { id: 'inv2', invoice_number: 'INV-2024-002', booking_id: 'b2', customer_id: 'c2', customer: { id: 'c2', name: 'Jane Smith', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, subtotal: 599, tax: 30, discount: 0, total: 629, status: 'paid', created_at: '2024-01-14', paid_at: '2024-01-14' },
  { id: 'inv3', invoice_number: 'INV-2024-003', booking_id: 'b3', customer_id: 'c3', customer: { id: 'c3', name: 'Bob Wilson', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' }, subtotal: 2999, tax: 150, discount: 100, total: 3049, status: 'unpaid', created_at: '2024-01-13' },
];

export default function InvoicesPage() {
  const [data] = useState(invoices);

  const columnHelper = createColumnHelper<Invoice>();
  const columns = [
    columnHelper.accessor('invoice_number', { header: 'Invoice #', cell: (info) => <span className="font-mono font-medium text-primary-600">{info.getValue()}</span> }),
    columnHelper.accessor('customer', { header: 'Customer', cell: (info) => info.getValue()?.name || 'N/A' }),
    columnHelper.accessor('total', { header: 'Amount', cell: (info) => <span className="font-semibold">{formatCurrency(info.getValue())}</span> }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <StatusBadge status={info.getValue()} /> }),
    columnHelper.accessor('created_at', { header: 'Date', cell: (info) => new Date(info.getValue()).toLocaleDateString() }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: () => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => toast.success('Viewing invoice')}><Eye className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => toast.success('Downloading invoice')}><Download className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => window.print()}><Printer className="h-4 w-4" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Invoices</h1>
        <p className="text-sm text-secondary-400 mb-6">Manage all invoices</p>
        <DataTable columns={columns} data={data} searchColumn="customer.name" searchPlaceholder="Search invoices..." />
      </motion.div>
    </div>
  );
}
