import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Coupon } from '@/types';

const coupons: Coupon[] = [
  { id: 'c1', code: 'WELCOME50', type: 'fixed', value: 500, min_order_amount: 1000, max_discount: 500, valid_from: '2024-01-01', valid_until: '2024-12-31', usage_limit: 100, usage_count: 23, is_active: true },
  { id: 'c2', code: 'SUMMER20', type: 'percentage', value: 20, min_order_amount: 500, max_discount: 1000, valid_from: '2024-06-01', valid_until: '2024-08-31', usage_limit: 50, usage_count: 12, is_active: true },
];

export default function CouponsPage() {
  const [data, setData] = useState(coupons);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleDelete = (id: string) => { setData((p) => p.filter((c) => c.id !== id)); toast.success('Coupon deleted'); };

  const columnHelper = createColumnHelper<Coupon>();
  const columns = [
    columnHelper.accessor('code', { header: 'Code', cell: (info) => <span className="font-mono font-semibold text-primary-600">{info.getValue()}</span> }),
    columnHelper.accessor('type', { header: 'Type', cell: (info) => <Badge variant="primary" className="capitalize">{info.getValue()}</Badge> }),
    columnHelper.accessor('value', { header: 'Value', cell: (info) => info.row.original.type === 'percentage' ? `${info.getValue()}%` : formatCurrency(info.getValue()) }),
    columnHelper.accessor('min_order_amount', { header: 'Min Order', cell: (info) => { const v = info.getValue(); return v ? formatCurrency(v) : '-'; } }),
    columnHelper.accessor('usage_count', { header: 'Used' }),
    columnHelper.accessor('is_active', { header: 'Status', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'danger'}>{info.getValue() ? 'Active' : 'Inactive'}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => handleDelete(info.row.original.id)}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Coupons</h1>
            <p className="text-sm text-secondary-400">Manage discount coupons</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Coupon</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="code" searchPlaceholder="Search coupons..." />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Create Coupon" size="md">
        <div className="space-y-4">
          <Input label="Coupon Code" placeholder="e.g. SAVE50" />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Discount Type" options={[{ value: 'percentage', label: 'Percentage' }, { value: 'fixed', label: 'Fixed' }]} placeholder="Select type" onChange={() => {}} />
            <Input label="Value" type="number" placeholder="Discount value" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Min Order Amount" type="number" placeholder="0" />
            <Input label="Max Discount" type="number" placeholder="0" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Valid From" type="date" />
            <Input label="Valid Until" type="date" />
          </div>
          <Input label="Usage Limit" type="number" placeholder="Unlimited" />
          <Switch label="Active" checked={true} onChange={() => {}} />
          <Button className="w-full" onClick={() => { toast.success('Coupon created'); setDialogOpen(false); }}>Create Coupon</Button>
        </div>
      </Dialog>
    </div>
  );
}
