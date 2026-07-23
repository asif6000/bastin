import { useState } from 'react';
import { motion } from 'framer-motion';
import { DataTable } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { createColumnHelper } from '@tanstack/react-table';
import { Plus, Pencil, Trash2, Shield } from 'lucide-react';
import { toast } from 'sonner';

const roles = [
  { id: 'r1', name: 'Admin', permissions: ['all'], userCount: 3 },
  { id: 'r2', name: 'Manager', permissions: ['bookings', 'customers', 'reports'], userCount: 5 },
  { id: 'r3', name: 'Staff', permissions: ['bookings.read', 'services.read'], userCount: 12 },
];

const allPermissions = [
  'dashboard', 'bookings', 'customers', 'employees', 'services', 'categories',
  'coupons', 'offers', 'payments', 'wallet', 'reports', 'invoices', 'reviews',
  'notifications', 'cms', 'roles', 'settings', 'logs',
];

export default function RolesPage() {
  const [data, setData] = useState(roles);
  const [dialogOpen, setDialogOpen] = useState(false);

  const columnHelper = createColumnHelper<typeof roles[0]>();
  const columns = [
    columnHelper.accessor('name', { header: 'Role', cell: (info) => (
      <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-primary-500" /><span className="font-medium">{info.getValue()}</span></div>
    ) }),
    columnHelper.accessor('permissions', { header: 'Permissions', cell: (info) => (
      <div className="flex flex-wrap gap-1">
        {info.getValue().map((p) => <Badge key={p} variant="primary" size="sm">{p}</Badge>)}
      </div>
    ) }),
    columnHelper.accessor('userCount', { header: 'Users' }),
    columnHelper.display({ id: 'actions', header: 'Actions', cell: (info) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm"><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="sm" onClick={() => { setData((p) => p.filter((r) => r.id !== info.row.original.id)); toast.success('Role deleted'); }}><Trash2 className="h-4 w-4 text-danger" /></Button>
      </div>
    ) }),
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div><h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Roles & Permissions</h1><p className="text-sm text-secondary-400">Manage user roles</p></div>
          <Button onClick={() => setDialogOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Role</Button>
        </div>
        <DataTable columns={columns} data={data} showSearch={false} />
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Create Role" size="md">
        <div className="space-y-4">
          <Input label="Role Name" />
          <div>
            <label className="mb-2 block text-sm font-medium text-secondary-700">Permissions</label>
            <div className="grid grid-cols-2 gap-2">
              {allPermissions.map((perm) => (
                <label key={perm} className="flex items-center gap-2 text-sm text-secondary-600">
                  <input type="checkbox" className="rounded border-secondary-300 text-primary-500" />
                  <span className="capitalize">{perm.replace(/_/g, ' ')}</span>
                </label>
              ))}
            </div>
          </div>
          <Button className="w-full" onClick={() => { toast.success('Role created'); setDialogOpen(false); }}>Create Role</Button>
        </div>
      </Dialog>
    </div>
  );
}
