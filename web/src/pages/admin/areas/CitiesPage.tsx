import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { City } from '@/types';

const cities: City[] = [
  { id: 'c1', name: 'New York', state: 'New York', is_active: true },
  { id: 'c2', name: 'Los Angeles', state: 'California', is_active: true },
  { id: 'c3', name: 'Chicago', state: 'Illinois', is_active: false },
];

export default function CitiesPage() {
  const [data, setData] = useState(cities);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<City | null>(null);

  const openEdit = (city: City) => { setEditing(city); setDialogOpen(true); };
  const handleDelete = (id: string) => { setData((p) => p.filter((c) => c.id !== id)); toast.success('City deleted'); };

  const columnHelper = createColumnHelper<City>();
  const columns = [
    columnHelper.accessor('name', { header: 'City', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('state', { header: 'State' }),
    columnHelper.accessor('is_active', { header: 'Status', cell: (info) => <Badge variant={info.getValue() ? 'success' : 'danger'}>{info.getValue() ? 'Active' : 'Inactive'}</Badge> }),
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
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Cities</h1>
            <p className="text-sm text-secondary-400">Manage serviceable cities</p>
          </div>
          <Button onClick={() => { setEditing(null); setDialogOpen(true); }} icon={<Plus className="h-4 w-4" />}>Add City</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="name" searchPlaceholder="Search cities..." />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editing ? 'Edit City' : 'Add City'} size="sm">
        <div className="space-y-4">
          <Input label="City Name" defaultValue={editing?.name} />
          <Input label="State" defaultValue={editing?.state} />
          <Switch label="Active" checked={editing?.is_active ?? true} onChange={() => {}} />
          <Button className="w-full" onClick={() => { toast.success(editing ? 'City updated' : 'City added'); setDialogOpen(false); }}>Save</Button>
        </div>
      </Dialog>
    </div>
  );
}
