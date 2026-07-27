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

const invoices: Invoice[] = [];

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
