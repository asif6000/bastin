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
import { formatCurrency } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Service } from '@/types';

const services: Service[] = [
  { id: '1', name: 'AC Installation', category_id: '1', sub_category_id: 's1', price: 1499, discounted_price: 999, duration: 60, image_urls: [], tags: ['AC', 'Installation'], is_active: true, rating: 4.8, review_count: 234, booking_count: 1200, created_at: '', description: 'Professional AC installation' },
  { id: '2', name: 'Pipe Repair', category_id: '2', sub_category_id: 's3', price: 799, discounted_price: 599, duration: 45, image_urls: [], tags: ['Plumbing', 'Repair'], is_active: true, rating: 4.6, review_count: 189, booking_count: 890, created_at: '', description: 'Fix leaking pipes' },
];

export default function ServicesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [data, setData] = useState(services);

  const openCreate = () => { setEditing(null); setDialogOpen(true); };
  const openEdit = (s: Service) => { setEditing(s); setDialogOpen(true); };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((s) => s.id !== id));
    toast.success('Service deleted');
  };

  const handleToggleStatus = (id: string) => {
    setData((prev) => prev.map((s) => s.id === id ? { ...s, is_active: !s.is_active } : s));
    toast.success('Status updated');
  };

  const columnHelper = createColumnHelper<Service>();
  const columns = [
    columnHelper.accessor('name', { header: 'Name', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('category_id', { header: 'Category', cell: (info) => <Badge>{info.getValue() === '1' ? 'AC Repair' : 'Plumbing'}</Badge> }),
    columnHelper.accessor('price', { header: 'Price', cell: (info) => formatCurrency(info.getValue()) }),
    columnHelper.accessor('duration', { header: 'Duration', cell: (info) => `${info.getValue()} min` }),
    columnHelper.accessor('is_active', {
      header: 'Status',
      cell: (info) => (
        <Switch checked={info.getValue()} onChange={() => handleToggleStatus(info.row.original.id)} size="sm" />
      ),
    }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => openEdit(info.row.original)}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => handleDelete(info.row.original.id)}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Services</h1>
            <p className="text-sm text-secondary-400">Manage all services</p>
          </div>
          <Button onClick={openCreate} icon={<Plus className="h-4 w-4" />}>Add Service</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="name" searchPlaceholder="Search services..." />
      </motion.div>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editing ? 'Edit Service' : 'Create Service'} size="xl">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Service Name" defaultValue={editing?.name} placeholder="Service name" />
            <Select label="Category" options={[{ value: '1', label: 'AC Repair' }, { value: '2', label: 'Plumbing' }, { value: '3', label: 'Electrical' }]} placeholder="Select category" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Price" type="number" defaultValue={editing?.price} />
            <Input label="Discounted Price" type="number" defaultValue={editing?.discounted_price} />
            <Input label="Duration (min)" type="number" defaultValue={editing?.duration} />
          </div>
          <Textarea label="Description" defaultValue={editing?.description} rows={3} />
          <Input label="Tags (comma separated)" defaultValue={editing?.tags?.join(', ')} placeholder="e.g. AC, Repair, Installation" />
          <Switch label="Active" checked={editing?.is_active ?? true} onChange={() => {}} />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => { toast.success(editing ? 'Service updated' : 'Service created'); setDialogOpen(false); }}>Save</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
