import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import { toast } from 'sonner';
import type { Salary } from '@/types';

const salaries: Salary[] = [];

export default function SalaryPage() {
  const [data, setData] = useState(salaries);

  const handlePay = (id: string) => {
    setData((prev) => prev.map((s) => s.id === id ? { ...s, status: 'paid' as const, paid_at: new Date().toISOString() } : s));
    toast.success('Salary paid');
  };

  const columnHelper = createColumnHelper<Salary>();
  const columns = [
    columnHelper.accessor('employee', { header: 'Employee', cell: (info) => info.getValue()?.name || 'N/A' }),
    columnHelper.accessor('month', { header: 'Month', cell: (info) => { const [y, m] = info.getValue().split('-'); return `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(m)-1]} ${y}`; } }),
    columnHelper.accessor('base_salary', { header: 'Base', cell: (info) => formatCurrency(info.getValue()) }),
    columnHelper.accessor('commission', { header: 'Commission', cell: (info) => formatCurrency(info.getValue()) }),
    columnHelper.accessor('total', { header: 'Total', cell: (info) => <span className="font-semibold">{formatCurrency(info.getValue())}</span> }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <Badge variant={info.getValue() === 'paid' ? 'success' : 'warning'}>{info.getValue()}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      info.row.original.status === 'pending'
        ? <Button size="sm" onClick={() => handlePay(info.row.original.id)}>Pay Now</Button>
        : <span className="text-xs text-secondary-400">Paid on {info.row.original.paid_at ? new Date(info.row.original.paid_at).toLocaleDateString() : 'N/A'}</span>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">Salary Management</h1>
        <p className="text-sm text-secondary-400 mb-6">Manage employee salaries</p>
        <DataTable columns={columns} data={data} searchColumn="employee.name" searchPlaceholder="Search..." />
      </motion.div>
    </div>
  );
}
