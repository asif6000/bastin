import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Subscription } from '@/types';

const subscriptions: Subscription[] = [
  { id: 's1', name: 'Basic Plan', price: 999, duration_days: 30, max_bookings: 5, features: ['5 bookings/month', 'Basic support', 'Email notifications'], is_active: true },
  { id: 's2', name: 'Premium Plan', price: 2499, duration_days: 30, max_bookings: 15, features: ['15 bookings/month', 'Priority support', 'SMS & Email notifications', 'Free cancellation'], is_active: true },
];

export default function SubscriptionsPage() {
  const [data, setData] = useState(subscriptions);
  const [dialogOpen, setDialogOpen] = useState(false);

  const columnHelper = createColumnHelper<Subscription>();
  const columns = [
    columnHelper.accessor('name', { header: 'Plan', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('price', { header: 'Price', cell: (info) => formatCurrency(info.getValue()) }),
    columnHelper.accessor('duration_days', { header: 'Duration', cell: (info) => `${info.getValue()} days` }),
    columnHelper.accessor('max_bookings', { header: 'Max Bookings' }),
    columnHelper.accessor('is_active', { header: 'Status', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'danger'}>{info.getValue() ? 'Active' : 'Inactive'}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => { setData((p) => p.filter((s) => s.id !== info.row.original.id)); toast.success('Plan deleted'); }}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Subscriptions</h1><p className="text-sm text-secondary-400">Manage subscription plans</p></div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Plan</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="name" />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Create Plan" size="md">
        <div className="space-y-4">
          <Input label="Plan Name" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Price" type="number" />
            <Input label="Duration (days)" type="number" />
          </div>
          <Input label="Max Bookings" type="number" />
          <Textarea label="Features (one per line)" rows={3} placeholder="Feature 1&#10;Feature 2&#10;Feature 3" />
          <Switch label="Active" checked={true} onChange={() => {}} />
          <Button className="w-full" onClick={() => { toast.success('Plan created'); setDialogOpen(false); }}>Create</Button>
        </div>
      </Dialog>
    </div>
  );
}
