import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2, Image } from 'lucide-react';
import { toast } from 'sonner';
import type { Offer } from '@/types';

const offers: Offer[] = [
  { id: 'o1', name: 'Summer Special', description: '20% off on all AC services', discount_type: 'percentage', discount_value: 20, valid_from: '2024-06-01', valid_until: '2024-08-31', is_active: true },
  { id: 'o2', name: 'First Booking', description: 'New customers get 15% off', discount_type: 'percentage', discount_value: 15, valid_from: '2024-01-01', valid_until: '2024-12-31', is_active: true },
];

export default function OffersPage() {
  const [data, setData] = useState(offers);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleDelete = (id: string) => { setData((p) => p.filter((o) => o.id !== id)); toast.success('Offer deleted'); };

  const columnHelper = createColumnHelper<Offer>();
  const columns = [
    columnHelper.accessor('name', { header: 'Name', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('discount_type', { header: 'Type', cell: (info) => <Badge variant="primary" className="capitalize">{info.getValue()}</Badge> }),
    columnHelper.accessor('discount_value', { header: 'Discount', cell: (info) => info.row.original.discount_type === 'percentage' ? `${info.getValue()}%` : `$${info.getValue()}` }),
    columnHelper.accessor('valid_until', { header: 'Valid Till' }),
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
          <div><h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Offers</h1><p className="text-sm text-secondary-400">Manage promotional offers</p></div><Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Offer</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="name" />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Create Offer" size="md">
        <div className="space-y-4">
          <Input label="Offer Title" />
          <Textarea label="Description" rows={2} />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Discount Type" options={[{ value: 'percentage', label: 'Percentage' }, { value: 'fixed', label: 'Fixed' }]} placeholder="Select" onChange={() => {}} />
            <Input label="Discount Value" type="number" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Valid From" type="date" />
            <Input label="Valid Until" type="date" />
          </div>
          <Button variant="outline" className="w-full" icon={<Image className="h-4 w-4" />}>Upload Image</Button>
          <Switch label="Active" checked={true} onChange={() => {}} />
          <Button className="w-full" onClick={() => { toast.success('Offer created'); setDialogOpen(false); }}>Create</Button>
        </div>
      </Dialog>
    </div>
  );
}
