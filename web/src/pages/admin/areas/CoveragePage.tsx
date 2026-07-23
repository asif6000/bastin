import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const coverage = [
  { id: 'cv1', zone: 'Downtown', city: 'New York', pincode: '10001', status: 'active' },
  { id: 'cv2', zone: 'Downtown', city: 'New York', pincode: '10002', status: 'active' },
  { id: 'cv3', zone: 'Upper East', city: 'New York', pincode: '10021', status: 'inactive' },
];

export default function CoveragePage() {
  const [data, setData] = useState(coverage);
  const [dialogOpen, setDialogOpen] = useState(false);

  const columnHelper = createColumnHelper<typeof coverage[0]>();
  const columns = [
    columnHelper.accessor('zone', { header: 'Zone' }),
    columnHelper.accessor('city', { header: 'City' }),
    columnHelper.accessor('pincode', { header: 'Pincode' }),
    columnHelper.accessor('status', { header: 'Status', cell: (info) => <Badge variant={info.getValue() === 'active' ? 'success' : 'danger'}>{info.getValue()}</Badge> }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <Button variant="ghost" size="sm" onClick={() => { setData((p) => p.filter((c) => c.id !== info.row.original.id)); toast.success('Coverage removed'); }}>
        <Trash2 className="h-4 w-4 text-danger" />
      </Button>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Coverage Areas</h1>
            <p className="text-sm text-secondary-400">Manage pincode coverage</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Coverage</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="pincode" />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Add Coverage" size="sm">
        <div className="space-y-4">
          <Select label="Zone" options={[{ value: 'z1', label: 'Downtown' }, { value: 'z2', label: 'Upper East' }]} placeholder="Select zone" onChange={() => {}} />
          <Input label="Pincode" placeholder="Enter pincode" />
          <Button className="w-full" onClick={() => { toast.success('Coverage added'); setDialogOpen(false); }}>Add</Button>
        </div>
      </Dialog>
    </div>
  );
}
