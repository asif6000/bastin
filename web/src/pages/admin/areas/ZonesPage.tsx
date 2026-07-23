import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Zone } from '@/types';

const zones: Zone[] = [
  { id: 'z1', name: 'Downtown', city_id: 'c1', pincodes: ['10001', '10002', '10003'], is_active: true },
  { id: 'z2', name: 'Upper East', city_id: 'c1', pincodes: ['10021', '10022'], is_active: true },
];

export default function ZonesPage() {
  const [data, setData] = useState(zones);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleDelete = (id: string) => { setData((p) => p.filter((z) => z.id !== id)); toast.success('Zone deleted'); };

  const columnHelper = createColumnHelper<Zone>();
  const columns = [
    columnHelper.accessor('name', { header: 'Zone', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('city_id', { header: 'City', cell: () => <Badge>New York</Badge> }),
    columnHelper.accessor('pincodes', { header: 'Pincodes', cell: (info) => info.getValue().join(', ') }),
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
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Zones</h1>
            <p className="text-sm text-secondary-400">Manage service zones</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Zone</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="name" />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Add Zone" size="sm">
        <div className="space-y-4">
          <Input label="Zone Name" />
          <Select label="City" options={[{ value: 'c1', label: 'New York' }, { value: 'c2', label: 'Los Angeles' }]} placeholder="Select city" onChange={() => {}} />
          <Input label="Pincodes (comma separated)" placeholder="e.g. 10001, 10002" />
          <Button className="w-full" onClick={() => { toast.success('Zone added'); setDialogOpen(false); }}>Save</Button>
        </div>
      </Dialog>
    </div>
  );
}
