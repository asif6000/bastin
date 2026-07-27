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
import type { SubCategory } from '@/types';

const subCategories: SubCategory[] = [];

export default function SubCategoriesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<SubCategory | null>(null);
  const [data, setData] = useState(subCategories);
  const [formData, setFormData] = useState({ name: '', is_active: true });

  const openCreate = () => {
    setEditing(null);
    setFormData({ name: '', is_active: true });
    setDialogOpen(true);
  };

  const openEdit = (sub: SubCategory) => {
    setEditing(sub);
    setFormData({ name: sub.name, is_active: sub.is_active });
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return toast.error('Please fill required fields');
    if (editing) {
      setData((prev) => prev.map((s) => s.id === editing.id ? { ...s, ...formData } : s));
      toast.success('Sub-category updated');
    } else {
      setData((prev) => [...prev, { id: String(Date.now()), category_id: '', ...formData, service_count: 0 }]);
      toast.success('Sub-category created');
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((s) => s.id !== id));
    toast.success('Sub-category deleted');
  };

  const columnHelper = createColumnHelper<SubCategory>();
  const columns = [
    columnHelper.accessor('name', { header: 'Name', cell: (info) => <span className="font-medium">{info.getValue()}</span> }),
    columnHelper.accessor('service_count', { header: 'Services' }),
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
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Sub Categories</h1>
            <p className="text-sm text-secondary-400">Manage sub categories</p>
          </div>
          <Button onClick={openCreate} icon={<Plus className="h-4 w-4" />}>Add Sub Category</Button>
        </div>
        <DataTable columns={columns} data={data} searchColumn="name" searchPlaceholder="Search..." />
      </motion.div>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editing ? 'Edit Sub Category' : 'Create Sub Category'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Sub category name" />
          <Switch label="Active" checked={formData.is_active} onChange={(v) => setFormData({ ...formData, is_active: v })} />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button type="submit">{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
